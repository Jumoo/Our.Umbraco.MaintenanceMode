export default {
  maintenance: {
    title: "Chế độ bảo trì",

    onMsg:
      "Trang web hiện đang ở chế độ bảo trì<br /> Khách truy cập sẽ thấy trang bảo trì ở tất cả các trang.",
    frozenMsg:
      "Các cập nhật nội dung và phương tiện trên trang web này hiện đang bị đóng băng<br /> không ai có thể lưu/cập nhật hoặc xóa nội dung hay phương tiện.",
    siteLockedMsg:
      "Trang web này đã bị khóa<br /> không ai có thể lưu, cập nhật, di chuyển hoặc xóa nội dung, phương tiện hay cài đặt.",

    btnModeOn: "Bật chế độ bảo trì",
    btnModeOff: "Tắt chế độ bảo trì",

    btnFreezeOn: "Đóng băng nội dung/phương tiện",
    btnFreezeOff: "Bỏ đóng băng nội dung/phương tiện",

    btnLockSiteOn: "Khóa trang web",
    btnLockSiteOff: "Mở khóa trang web",

    btnAdvanced: "Tùy chọn nâng cao",

    webConfigWarn:
      "Chế độ bảo trì đã được bật trong appsettings.json, vì vậy bạn không thể bật hoặc tắt nó qua bảng điều khiển.",

    labelTemplate: "Tên mẫu",
    labelTemplateDesc: "Mẫu sẽ được sử dụng trên trang bảo trì.",

    labelUnfreeze: "Người dùng không bị đóng băng/khóa",
    labelUnfreezeDesc:
      "Những người dùng vẫn có thể chỉnh sửa khi nội dung bị đóng băng hoặc khóa. Khóa người dùng, tên người dùng hoặc email, phân tách bằng dấu phẩy.",

    labelPageTitle: "Tiêu đề trang",
    labelPageTitleDesc: "Tiêu đề của trang bảo trì trong trình duyệt của bạn.",

    labelTitle: "Tiêu đề",
    labelTitleDesc: "Tiêu đề trên trang bảo trì.",

    labelText: "Văn bản",
    labelTextDesc: "Văn bản trên trang bảo trì.",

    labelUrlWhitelist: "Danh sách URL cho phép",
    labelUrlWhitelistDesc:
      "Các đường dẫn phân tách bằng dấu phẩy sẽ bỏ qua trang bảo trì, ví dụ /health,/robots. Đường dẫn phải khớp chính xác. /umbraco và /umbraco-signin-oidc (đăng nhập Umbraco Cloud) luôn được cho phép.",

    labelIpWhitelist: "Danh sách IP cho phép",
    labelIpWhitelistDesc:
      "Các địa chỉ IP hoặc dải CIDR phân tách bằng dấu phẩy sẽ bỏ qua trang bảo trì, ví dụ 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL trạng thái công khai",
    labelPublicStatusDesc:
      "Cho phép bất kỳ ai đọc trạng thái bảo trì, đóng băng và khóa (và không gì khác) tại /umbraco/maintenance/status, dành cho các bảng điều khiển giám sát.",
  },
};
