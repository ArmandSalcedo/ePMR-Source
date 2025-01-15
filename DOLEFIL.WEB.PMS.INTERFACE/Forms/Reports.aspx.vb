Imports System.IO
Imports DOLEFIL.WEB.PMS.CORE
Imports OfficeOpenXml
Public Class Reports
    Inherits System.Web.UI.Page

    'Public Sub ExportExcel()


    '    Dim sw As New StringWriter()
    '    Dim htw As New HtmlTextWriter(sw)
    '    Dim tblX As New GridView
    '    Dim strhdr As String = "<h3> Infinium to GL Audit Logs </h3>"


    '    Response.ClearContent()
    '    Response.Buffer = True
    '    Response.AddHeader("content-disposition", String.Format("attachment; filename={0}", Now.ToString("yyyy-MM-dd") & " Infinium to GL Audit Log.xls"))
    '    Response.ContentType = "application/ms-excel"
    '    tblX.DataSource = sqlutil.executeQueryExcel("SELECT * FROM DBO.vw_EmployeePMRDtl WHERE EvalYear = " & SQLParam)
    '    tblX.DataBind()

    '    For c As Integer = 0 To tblX.Rows.Count - 1
    '        tblX.Rows.Item(c).Attributes.Add("class", "textmode")
    '    Next


    '    tblX.RenderControl(htw)
    '    'HttpResponse.Write(strhdr)
    '    HttpContext.Current.Response.Write(strhdr)

    '    Dim style As String = "<style> .textmode { mso-number-format:\@; } </style>"
    '    Response.Write(style)
    '    HttpContext.Current.Response.Write("<b>GL Posting Reports</b><br/>")
    '    Response.Write("Date & Time: " & Now())

    '    Response.Write(sw.ToString())
    '    Response.[End]()


    'End Sub
    Public Sub toexcel(ByVal dt As DataTable, ByVal Filename As String)
        Dim ms As MemoryStream = DataTableToExcelXlsx(dt, "Sheet1")
        ms.WriteTo(HttpContext.Current.Response.OutputStream)
        HttpContext.Current.Response.ContentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        HttpContext.Current.Response.AddHeader("Content-Disposition", "attachment;filename=" & Filename)
        HttpContext.Current.Response.StatusCode = 200
        HttpContext.Current.Response.[End]()
    End Sub

    Public Shared Function DataTableToExcelXlsx(ByVal table As DataTable, ByVal sheetName As String) As MemoryStream
        ExcelPackage.LicenseContext = LicenseContext.NonCommercial
        Dim Result As MemoryStream = New MemoryStream()
        Dim pack As ExcelPackage = New ExcelPackage()
        Dim ws As ExcelWorksheet = pack.Workbook.Worksheets.Add(sheetName)
        Dim col As Integer = 1
        Dim row As Integer = 1

        For Each column As DataColumn In table.Columns
            ws.Cells(row, col).Value = column.ColumnName.ToString()
            col += 1
        Next

        col = 1
        row = 2

        For Each rw As DataRow In table.Rows

            For Each cl As DataColumn In table.Columns
                If rw(cl.ColumnName) IsNot DBNull.Value Then ws.Cells(row, col).Value = rw(cl.ColumnName).ToString()
                col += 1
            Next

            row += 1
            col = 1
        Next

        pack.SaveAs(Result)
        Return Result
    End Function

    Private Sub btnGenerate_Click(sender As Object, e As EventArgs) Handles btnGenerate.Click
        ' ExportExcel()
        Dim SQLParam As String = Me.Request.Form.[Get]("hlclstor")
        toexcel(sqlutil.executeQueryExcel("SELECT * FROM DBO.vw_EmployeePMRDtl WHERE EvalYear = " & SQLParam), "PMRDetails.xlsx")
    End Sub
End Class