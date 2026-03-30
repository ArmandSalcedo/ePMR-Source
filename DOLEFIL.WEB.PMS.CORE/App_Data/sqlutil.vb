Imports System.Data.SqlClient

Public Class Server

    Public Shared ReadOnly Property ServerConnection() As String
        Get
            'Return "Server=pol-dfl-sql2\MSSQLDEV; Database=PMRDEV; Integrated Security=SSPI;"
            'Return "Server=206.101.216.77\MSSQLPRD; Database=PMRPRD; Integrated Security=SSPI;"
            'Return "Data Source=206.101.216.77\MSSQLPRD;Initial Catalog=PMRPRD;User ID=admn;PWD=dole.2018"
            ' Return "Data Source=206.101.216.231\MSSQLPRD;Initial Catalog=PMRPRD;User ID=TNAUser;PWD=D0l3philippines"
            'Return "Data Source=206.101.216.183;Initial Catalog=PMRPRD;User ID=hrpro;PWD=D0l3philippines"
            Dim DBConnection As New SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings("DatabaseMSSql").ConnectionString)
            Dim value = DBConnection.ConnectionString
            Return value
        End Get
    End Property

End Class

Public Class sqlutil

    Public Structure sqlParam
        Dim pName As String
        Dim pValue As Object

        Sub New(ByVal pName As String, ByVal pValue As Object)
            Me.pName = pName
            Me.pValue = pValue
        End Sub

    End Structure

    Public Shared Sub executeDML(ByVal sql As String, ByVal params As List(Of sqlParam))

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand(sql, cnn)

            For Each p As sqlParam In params
                cmd.Parameters.AddWithValue(p.pName, p.pValue)
            Next

            cmd.ExecuteNonQuery()
            cnn.Close()
        End Using
    End Sub

    Public Shared Sub executeDML(ByVal sql As String)

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand(sql, cnn)

            cmd.ExecuteNonQuery()
            cnn.Close()
        End Using
    End Sub

    Public Shared Function executeQuery(ByVal sql As String) As Structures.Response
        Dim resp As New Structures.Response
        Dim test As New DataTable

        Try
            Using cnn As New SqlConnection(Server.ServerConnection)
                cnn.Open()
                Dim da As New SqlDataAdapter(New SqlCommand(sql, cnn))
                da.Fill(test)

                If test.Rows.Count > 0 Then
                    resp.err = "0"
                    resp.data = test
                Else
                    resp.err = "1"
                End If
                cnn.Close()

                resp.status = "1"
            End Using
        Catch ex As Exception
            resp.status = "0"
        End Try

        Return resp
    End Function

    Public Shared Function executeQueryExcel(ByVal sql As String) As DataTable
        Dim ret As New DataTable

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim da As New SqlDataAdapter(New SqlCommand(sql, cnn))
            da.Fill(ret)

            cnn.Close()
        End Using

        Return ret
    End Function

    Public Shared Function ExecuteProcedure(ByVal storedProce As String) As Structures.Response
        Dim resp As New Structures.Response
        Dim data As New DataTable
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand(storedProce, cnn)
            cmd.CommandType = CommandType.StoredProcedure

            Dim da As New SqlDataAdapter(cmd)
            da.Fill(data)
            resp.data = data
            cnn.Close()
        End Using

        Return resp
    End Function

    Public Shared Function GetValueString(ByVal sqlQRY As String) As String
        Try
            Dim gvalue As String = ""
            Using OdbcHeaderCnn As New SqlConnection(Server.ServerConnection)
                OdbcHeaderCnn.Open()
                Dim OdbcHeaderCmd As New SqlCommand
                OdbcHeaderCmd.Connection = OdbcHeaderCnn
                OdbcHeaderCmd.CommandType = CommandType.Text
                OdbcHeaderCmd.CommandText = sqlQRY
                Dim dr As SqlDataReader
                dr = OdbcHeaderCmd.ExecuteReader
                While dr.Read
                    gvalue = dr.Item(0).ToString
                End While
                GetValueString = gvalue
                OdbcHeaderCnn.Close()
            End Using
        Catch ex As Exception
            GetValueString = ""
        End Try
    End Function

End Class