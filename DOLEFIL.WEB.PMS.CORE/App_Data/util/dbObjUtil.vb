Imports System.Data.SqlClient

'Imports dbUtil

Public Class dbObjUtil

    'Structure
    'Query ID and it's parameter/s
    Public Shared strConn As String = "Server=POL-DFL-SQL2\MSSQLDEV; Database=AGRDEV; Integrated Security=SSPI;"

    Public Structure CboSqlParam
        Dim QryId As String
        Dim params() As Object

        Sub New(ByVal qryId As String, ByVal params() As Object)
            Me.QryId = qryId
            Me.params = params
        End Sub

    End Structure

    Friend Structure cboItems
        Private _value, _text As String

        Public Property Value() As String
            Get
                Return _value
            End Get
            Set(ByVal value As String)
                _value = value
            End Set
        End Property

        Public Property Text() As String
            Get
                Return _text
            End Get
            Set(ByVal value As String)
                _text = value
            End Set
        End Property

        Sub New(ByVal value As String, ByVal text As String)
            Me.Value = value
            Me.Text = text
        End Sub

    End Structure

    Public Shared Sub FillComboBox(ByRef tmpCBO As DropDownList, ByVal cmd As String, Optional ByVal DefaultValue As String = Nothing)

        Try
            Using sqlConn As New SqlConnection(strConn)
                Using sqlCmd As New SqlCommand()
                    sqlCmd.CommandText = cmd
                    sqlCmd.Connection = sqlConn
                    sqlConn.Open()
                    Dim da As New SqlDataAdapter(sqlCmd)
                    Dim dt As New DataTable()
                    da.Fill(dt)
                    tmpCBO.DataSource = dt
                    tmpCBO.DataValueField = dt.Columns(0).ColumnName
                    tmpCBO.DataTextField = dt.Columns(1).ColumnName
                    tmpCBO.DataBind()
                    sqlConn.Close()

                    'Adding "Please select" option in dropdownlist for validation
                    tmpCBO.Items.Insert(0, New ListItem(DefaultValue, ""))

                End Using
            End Using
        Catch
        End Try

    End Sub

End Class