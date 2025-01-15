Option Strict On

Imports System.Data.SqlClient

''' <summary>
''' A core function for database access
''' </summary>
Public Class clSqlUtil

    ''' <summary>
    ''' Static server connection
    ''' </summary>
    ''' <returns>SQL Connection String</returns>
    Public Shared ReadOnly Property ServerConnection() As String
        Get
            Return "Server=pol-dfl-sql2\MSSQLDEV; Database=PMRDEV; Integrated Security=SSPI;"
            'Return "Server=pol-dfl-sql2\MSSQLPRD; Database=PMRPRD; Integrated Security=SSPI;"
        End Get
    End Property

    Public Structure sqlParam
        Dim pName As String
        Dim pValue As Object

        Sub New(ByVal pName As String, ByVal pValue As Object)
            Me.pName = pName
            Me.pValue = pValue
        End Sub

    End Structure

    ''' <summary>
    ''' Executes an SQL Query with data
    ''' Based on Structures.Response
    ''' err - error, data - datatable
    ''' Err is set to 1 when data is null
    ''' </summary>
    ''' <param name="sqlString">SQL String to be executed</param>
    ''' <returns>Returns a struct with err and data </returns>
    Public Shared Function executeQuery(ByVal sqlString As String) As Structures.Response
        Dim resp As New Structures.Response
        Dim test As New DataTable

        Try
            Using cnn As New SqlConnection(Server.ServerConnection)
                cnn.Open()
                Dim da As New SqlDataAdapter(New SqlCommand(sqlString, cnn))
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

    ''' <summary>
    '''
    ''' </summary>
    ''' <param name="storedProce"></param>
    ''' <returns></returns>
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

End Class