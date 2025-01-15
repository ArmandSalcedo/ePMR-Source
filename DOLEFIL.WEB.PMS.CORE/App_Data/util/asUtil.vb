Imports System.Data.Odbc

Public Class SettingsAS

    Public Shared ReadOnly Property ServerConnection() As String
        Get
            Return "DRIVER=iSeries Access ODBC Driver; DBQ=AGRDEVLIB; COMMANDTIMEOUT=10000; TRANSLATE=1; ALLOWUNSCHAR=1; CMT=0; PKG=QGPL/DEFAULT(IBM),2,0,1,0,512; LANGUAGEID=ENU; DFTPKGLIB=QGPL; SYSTEM=206.101.216.14;UID=jculanag;PWD=march15;"
        End Get
    End Property

End Class

Public Class asUtil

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

        Using cnn As New OdbcConnection(SettingsAS.ServerConnection)
            cnn.Open()

            Dim da As New OdbcDataAdapter(New OdbcCommand(sql, cnn))

            da.Fill(ret)

            cnn.Close()
        End Using

        Return ret
    End Function

    Public Shared Function executeQuery(ByVal cnn As OdbcConnection, ByVal sql As String) As DataTable
        Dim ret As New DataTable

        Dim da As New OdbcDataAdapter(New OdbcCommand(sql, cnn))
        da.Fill(ret)

        Return ret
    End Function

    Public Shared Function executeQuery(ByVal sql As String, ByVal params As List(Of sqlParam)) As DataTable
        Dim ret As New DataTable

        Using cnn As New OdbcConnection(SettingsAS.ServerConnection)
            cnn.Open()

            Dim da As OdbcDataAdapter
            Dim cmd As New OdbcCommand(sql, cnn)

            For Each p As sqlParam In params
                cmd.Parameters.AddWithValue(p.pName, p.pValue)
            Next

            da = New OdbcDataAdapter(cmd)

            da.Fill(ret)

            cnn.Close()
        End Using

        Return ret
    End Function

    Public Shared Function executeQuery(ByVal cnn As OdbcConnection, ByVal sql As String, ByVal params As List(Of sqlParam)) As DataTable
        Dim ret As New DataTable

        Dim da As OdbcDataAdapter
        Dim cmd As New OdbcCommand(sql, cnn)

        ''JPAJO September 8 For Report timeouts
        cmd.CommandTimeout = 300

        For Each p As sqlParam In params
            cmd.Parameters.AddWithValue(p.pName, p.pValue)
        Next

        da = New OdbcDataAdapter(cmd)

        da.Fill(ret)

        Return ret
    End Function

    Public Shared Sub executeDML(ByVal sql As String)

        Using cnn As New OdbcConnection(SettingsAS.ServerConnection)
            cnn.Open()

            Dim cmd As New OdbcCommand(sql, cnn)
            cmd.ExecuteNonQuery()

            cnn.Close()
        End Using

    End Sub

    Public Shared Sub executeDML(ByVal cnn As OdbcConnection, ByVal sql As String)

        Dim cmd As New OdbcCommand(sql, cnn)
        cmd.ExecuteNonQuery()

    End Sub

    Public Shared Sub executeDML(ByVal sql As String, ByVal params As List(Of sqlParam))

        Using cnn As New OdbcConnection(SettingsAS.ServerConnection)
            cnn.Open()

            Dim cmd As New OdbcCommand(sql, cnn)

            For Each p As sqlParam In params
                cmd.Parameters.AddWithValue(p.pName, p.pValue)
            Next

            cmd.ExecuteNonQuery()

            cnn.Close()
        End Using

    End Sub

    Public Shared Function executeDMLScalar(ByVal sql As String, ByVal params As List(Of sqlParam)) As Integer
        Dim ID As Integer
        Using cnn As New OdbcConnection(SettingsAS.ServerConnection)
            cnn.Open()

            Dim cmd As New OdbcCommand(sql, cnn)

            For Each p As sqlParam In params
                cmd.Parameters.AddWithValue(p.pName, p.pValue)
            Next

            ID = cmd.ExecuteScalar()

            cnn.Close()
        End Using
        Return ID
    End Function

    Public Shared Sub executeDML(ByVal cnn As OdbcConnection, ByVal sql As String, ByVal params As List(Of sqlParam))

        Dim cmd As New OdbcCommand(sql, cnn)

        For Each p As sqlParam In params
            cmd.Parameters.AddWithValue(p.pName, p.pValue)
        Next

        cmd.ExecuteNonQuery()

    End Sub

    Public Shared Function CreateConnection() As OdbcConnection
        Return New OdbcConnection(SettingsAS.ServerConnection)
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

End Class