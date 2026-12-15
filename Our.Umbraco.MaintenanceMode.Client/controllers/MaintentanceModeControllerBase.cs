using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Umbraco.Cms.Api.Common.Attributes;
using Umbraco.Cms.Web.Common.Authorization;
using Umbraco.Cms.Web.Common.Routing;

namespace Our.Umbraco.MaintenanceMode.Client.controllers
{
    [ApiController]
    [BackOfficeRoute("maintenance/api/v{version:apiVersion}")]
    // the dashboard lives in the content section, so the api needs the same access.
    [Authorize(Policy = AuthorizationPolicies.SectionAccessContent)]
    [MapToApi("maintenance")]
    public class MaintentanceModeControllerBase : ControllerBase
    {
    }
}
