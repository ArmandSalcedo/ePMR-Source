Public Class dnsUtil

    Public Shared Function getHostName(ByVal ipAddress As String) As String
        Dim host As String = ipAddress

        Try
            host = System.Net.Dns.GetHostEntry(ipAddress).HostName.Split(".")(0)
        Catch ex As Exception
        End Try

        Return host
    End Function

End Class