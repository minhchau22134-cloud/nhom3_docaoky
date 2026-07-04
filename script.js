/**
 * Hàm xuất dữ liệu từ bảng Đăng ký khóa học sang file Excel (.xls)
 * @param {string} tableID - ID của thẻ <table> cần xuất.
 * @param {string} filename - Tên file Excel tải về.
 */
function exportTableToExcel(tableID, filename = '') {
    var dataType = 'application/vnd.ms-excel';
    var tableSelect = document.getElementById(tableID);
    
    if (!tableSelect) {
        console.error("Không tìm thấy dữ liệu bảng: " + tableID);
        return;
    }

    var excelTemplate = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="UTF-8">
            <!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>DangKyKhoaHoc</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->
        </head>
        <body>
            ${tableSelect.outerHTML}
        </body>
        </html>
    `;

    // Tên file mặc định khi tải về
    filename = filename ? filename + '.xls' : 'danh_sach_dang_ky_khoa_hoc.xls';
    
    var downloadLink = document.createElement("a");
    document.body.appendChild(downloadLink);
    
    var blob = new Blob(['\ufeff' + excelTemplate], {
        type: dataType
    });
    
    var url = URL.createObjectURL(blob);
    downloadLink.href = url;
    downloadLink.download = filename;
    downloadLink.click();
    document.body.removeChild(downloadLink);
}