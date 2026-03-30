Imports System.Data.Odbc
Imports System.Data.SqlClient

Public Class Settings

    Public Shared ReadOnly Property ServerConnection() As String
        Get
            Dim DBConnection As New SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings("DatabaseMSSql").ConnectionString)
            Dim value = DBConnection.ConnectionString
            Return value
            'Return "Server=pol-dfl-sql2\MSSQLPRD; Database=PMRPRD; Integrated Security=SSPI;"
        End Get
    End Property

End Class

Public Class dbUtil

    Public Structure sqlParam
        Dim pName As String
        Dim pValue As Object

        Sub New(ByVal pName As String, ByVal pValue As Object)
            Me.pName = pName
            Me.pValue = pValue
        End Sub

    End Structure

    Public Shared Function executeQuery(ByVal sql As String) As DataTable
        Dim ret As New DataTable

        Using cnn As New SqlConnection(Settings.ServerConnection)
            cnn.Open()

            Dim da As New SqlDataAdapter(New SqlCommand(sql, cnn))

            da.Fill(ret)

            cnn.Close()
        End Using

        Return ret
    End Function

    Public Shared Function executeQuery(ByVal cnn As SqlConnection, ByVal sql As String) As DataTable
        Dim ret As New DataTable

        Dim da As New SqlDataAdapter(New SqlCommand(sql, cnn))
        da.Fill(ret)

        Return ret
    End Function

    Public Shared Function executeQuery(ByVal sql As String, ByVal params As List(Of sqlParam)) As DataTable
        Dim ret As New DataTable

        Using cnn As New SqlConnection(Settings.ServerConnection)
            cnn.Open()

            Dim da As SqlDataAdapter
            Dim cmd As New SqlCommand(sql, cnn)

            For Each p As sqlParam In params
                cmd.Parameters.AddWithValue(p.pName, p.pValue)
            Next

            da = New SqlDataAdapter(cmd)

            da.Fill(ret)

            cnn.Close()
        End Using

        Return ret
    End Function

    Public Shared Function executeQuery(ByVal cnn As SqlConnection, ByVal sql As String, ByVal params As List(Of sqlParam)) As DataTable
        Dim ret As New DataTable

        Dim da As SqlDataAdapter
        Dim cmd As New SqlCommand(sql, cnn)

        ''JPAJO September 8 For Report timeouts
        cmd.CommandTimeout = 10000

        For Each p As sqlParam In params
            cmd.Parameters.AddWithValue(p.pName, p.pValue)
        Next

        da = New SqlDataAdapter(cmd)

        da.Fill(ret)

        Return ret
    End Function

    Public Shared Sub executeDML(ByVal sql As String)

        Using cnn As New SqlConnection(Settings.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand(sql, cnn)
            cmd.CommandTimeout = 0
            cmd.ExecuteNonQuery()

            cnn.Close()
        End Using

    End Sub

    Public Shared Sub executeDML(ByVal sql As String, ByVal ParamArray parameters As SqlParameter())

        Using cnn As New SqlConnection(Settings.ServerConnection)
            Dim cmd As New SqlCommand
            cnn.Open()
            cmd.Connection = cnn
            cmd.CommandType = CommandType.Text
            cmd.CommandText = sql
            cmd.Parameters.AddRange(parameters)
            cmd.CommandTimeout = 0
            cmd.ExecuteNonQuery()
            cnn.Close()
        End Using

    End Sub

    Public Shared Sub executeDML(ByVal cnn As SqlConnection, ByVal sql As String)

        Dim cmd As New SqlCommand(sql, cnn)
        cmd.CommandTimeout = 10000
        cmd.ExecuteNonQuery()

    End Sub

    Public Shared Sub executeDML(ByVal sql As String, ByVal params As List(Of sqlParam))

        Using cnn As New SqlConnection(Settings.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand(sql, cnn)

            For Each p As sqlParam In params
                cmd.Parameters.AddWithValue(p.pName, p.pValue)
            Next

            cmd.CommandTimeout = 10000
            cmd.ExecuteNonQuery()

            cnn.Close()
        End Using

    End Sub

    Public Shared Function executeDMLScalar(ByVal sql As String, ByVal params As List(Of sqlParam)) As Integer
        Dim ID As Integer
        Using cnn As New SqlConnection(Settings.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand(sql, cnn)

            For Each p As sqlParam In params
                cmd.Parameters.AddWithValue(p.pName, p.pValue)
            Next

            ID = cmd.ExecuteScalar()

            cnn.Close()
        End Using
        Return ID
    End Function

    Public Shared Sub executeDML(ByVal cnn As SqlConnection, ByVal sql As String, ByVal params As List(Of sqlParam))

        Dim cmd As New SqlCommand(sql, cnn)

        For Each p As sqlParam In params
            cmd.Parameters.AddWithValue(p.pName, p.pValue)
        Next

        cmd.CommandTimeout = 10000
        cmd.ExecuteNonQuery()

    End Sub

    Public Shared Function CreateConnection() As SqlConnection
        Return New SqlConnection(Settings.ServerConnection)
    End Function

    Public Class sysConfiguration

        Public Shared ReadOnly Property webTmpDirectory() As String
            Get
                Return HttpContext.Current.Server.MapPath("/tmp")
            End Get
        End Property

        'Public Shared ReadOnly Property tmpDirectory() As String
        '    Get
        '        'Return "C:\eGatePass\tmp"
        '    End Get
        'End Property

    End Class

    Structure ReturnDatable
        Public dt(,) As String
        Public columns As List(Of String)
    End Structure

    Public Shared Function executeSQLQuery(ByVal sql As String) As ReturnDatable
        Dim ret As New DataTable
        Dim rt As New ReturnDatable

        Dim collist As List(Of String) = New List(Of String)
        Dim rowlist As List(Of String) = New List(Of String)

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()
            Dim da As New SqlDataAdapter(New SqlCommand(sql, cnn))
            Dim ds As New DataTable
            da.Fill(ds)
            ret = ds
            cnn.Close()
        End Using

        ReDim rt.dt(ret.Rows.Count - 1, ret.Columns.Count - 1)
        For j As Integer = 0 To ret.Rows.Count - 1
            For c As Integer = 0 To ret.Columns.Count - 1
                rt.dt(j, c) = "<textarea disabled style='width:90%; color:black;' class=" & "txta" & c + 1 & ">" & ret.Rows(j).Item(c).ToString() & "</textarea>"
            Next
        Next

        For c As Integer = 0 To ret.Columns.Count - 1
            collist.Add(ret.Columns(c).ColumnName)
        Next
        rt.columns = collist


        Return rt
    End Function

    Public Shared Function executeSQLQueryV2(ByVal sql As String) As ReturnDatable
        Dim ret As New DataTable
        Dim rt As New ReturnDatable

        Dim collist As List(Of String) = New List(Of String)
        Dim rowlist As List(Of String) = New List(Of String)

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()
            Dim da As New SqlDataAdapter(New SqlCommand(sql, cnn))
            Dim ds As New DataTable
            da.Fill(ds)
            ret = ds
            cnn.Close()
        End Using

        ReDim rt.dt(ret.Rows.Count - 1, ret.Columns.Count - 1)
        For j As Integer = 0 To ret.Rows.Count - 1
            For c As Integer = 0 To ret.Columns.Count - 1
                rt.dt(j, c) = ret.Rows(j).Item(c).ToString()
            Next
        Next
        For c As Integer = 0 To ret.Columns.Count - 1
            collist.Add(ret.Columns(c).ColumnName)
        Next
        rt.columns = collist
        Return rt
    End Function

    Public Shared Function executeQueryJSON(ByVal sql As String) As ReturnDatable
        Dim ret As New DataTable
        Dim rt As New ReturnDatable

        Dim collist As List(Of String) = New List(Of String)
        Dim rowlist As List(Of String) = New List(Of String)

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()
            Dim da As New SqlDataAdapter(New SqlCommand(sql, cnn))
            Dim ds As New DataTable
            da.Fill(ds)
            ret = ds
            cnn.Close()
        End Using

        ReDim rt.dt(ret.Rows.Count - 1, ret.Columns.Count - 1)
        For j As Integer = 0 To ret.Rows.Count - 1
            For c As Integer = 0 To ret.Columns.Count - 1
                rt.dt(j, c) = ret.Rows(j).Item(c).ToString()
            Next
        Next

        For c As Integer = 0 To ret.Columns.Count - 1
            collist.Add(ret.Columns(c).ColumnName)
        Next
        rt.columns = collist


        Return rt
    End Function

End Class