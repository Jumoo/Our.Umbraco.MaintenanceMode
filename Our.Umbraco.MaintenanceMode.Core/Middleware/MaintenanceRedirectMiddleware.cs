using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

using Our.Umbraco.MaintenanceMode.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Threading.Tasks;

using Umbraco.Cms.Core;
using Umbraco.Cms.Core.Services;
using Umbraco.Extensions;

namespace Our.Umbraco.MaintenanceMode.Middleware
{
    public class MaintenanceRedirectMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<MaintenanceRedirectMiddleware> _logger;
        private readonly IMaintenanceModeService _maintenanceModeService;
        private readonly IRuntimeState _runtimeState;
        
        public MaintenanceRedirectMiddleware(RequestDelegate next,
            ILogger<MaintenanceRedirectMiddleware> logger,
            IMaintenanceModeService maintenanceService,
            IRuntimeState runtimeState)
        {
            _next = next;
            _logger = logger;
            _maintenanceModeService = maintenanceService;
            _runtimeState = runtimeState;
        }

        public async Task InvokeAsync(HttpContext context, IBackofficeUserAccessor backofficeUserAccessor)
        {
            _logger.LogDebug("Maintenance mode middleware triggered {url}", context.Request.Path.Value?.Replace("\r", "").Replace("\n", ""));

            if (IsAllowedPath(context) == true)
            {
                await _next(context);
                return;
            }

            if (IsAllowedIp(context) == true)
            {
                await _next(context);
                return;
            }

            bool IsAuthenticated = IsBackOfficeAuthenticated(backofficeUserAccessor);

            if (backofficeUserAccessor != null)
            {
                if (_runtimeState.Level == RuntimeLevel.Run &&
                    _maintenanceModeService.Status.IsInMaintenanceMode)
                {
                    // todo figure out how to do this check here
                    if (!_maintenanceModeService.Status.Settings.AllowBackOfficeUsersThrough
                        && IsAuthenticated)
                    {
                        context = HandleRequest(context);
                    }
                    else if (!IsAuthenticated)
                    {
                        context = HandleRequest(context);
                    }
                }
            }

            await _next(context);
        }

        private bool IsBackOfficeAuthenticated(IBackofficeUserAccessor backofficeUserAccessor) {
            try {
                return backofficeUserAccessor.BackofficeUser?.IsAuthenticated ?? false;
            }
            catch(System.Exception ex) {
                // in v10 - this thows an erro internally, if there is no backoffice user 🤷‍♀️
                // _logger.LogWarning(ex, "Error getting back office user");
                return false;
            }
        }

        private static HttpContext HandleRequest(HttpContext context)
        {
            var newPath = new PathString($"/{MaintenanceMode.MaintenanceRoot}");

            context.Features.Set<IStatusCodeReExecuteFeature>(new StatusCodeReExecuteFeature()
            {
                OriginalPath = context.Request.Path,
                OriginalPathBase = context.Request.PathBase.Value,
                OriginalQueryString = context.Request.QueryString.HasValue
                    ? context.Request.QueryString.Value
                    : null,
            });

            context.Request.Path = newPath;
            return context;
        }

        

        private bool IsAllowedPath(HttpContext context)
        {
            var urlList = (_maintenanceModeService.Settings?.UrlWhitelist ?? string.Empty)
                .Split(',', System.StringSplitOptions.RemoveEmptyEntries)
                .Select(x => x.Trim(' ', '/', '\\')).ToList();
            urlList.AddRange(MaintenanceMode.WellKnownUrls);
            if (urlList.Contains(context.Request.Path.Value.Trim('/'), StringComparer.OrdinalIgnoreCase))
            {
                return true;
            }
            else return false;
        }

        private bool IsAllowedIp(HttpContext context)
        {
            var ipList = _maintenanceModeService.Settings?.IpWhitelist.ToDelimitedList() ?? Enumerable.Empty<string>();
            var clientIp = context.Connection.RemoteIpAddress;
            if (clientIp == null) return false;

            // only unwrap ::ffff:a.b.c.d - mapping any other IPv6 address to IPv4 keeps
            // just its last 32 bits, which a client can choose.
            if (clientIp.IsIPv4MappedToIPv6) clientIp = clientIp.MapToIPv4();

            foreach (var ip in ipList)
            {
                if (!ip.Contains("/"))
                {
                    if (IPAddress.TryParse(ip, out var allowed) && allowed.Equals(clientIp)) return true;
                    continue;
                }

                if (IPNetwork2.TryParse(ip, out var ipnetwork)
                    && ipnetwork.AddressFamily == clientIp.AddressFamily)
                {
                    if (ipnetwork.Contains(clientIp)) return true;
                }
                
            }
            return false;
        }
    }
}
