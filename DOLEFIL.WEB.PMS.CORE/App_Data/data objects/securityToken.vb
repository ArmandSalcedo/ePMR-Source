Imports System.Xml

Public Class securityToken

    Private Shared Sub RejectPreviousSession(ByVal IP_ADDR As String, ByVal UID As String)
        For Each row In dbUtil.executeQuery("Select [token], [logout] from [tbl_t_adm_security_token] where [uid]=@p1 and [logout]='false' ",
                                            New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", UID)}.ToList()).Rows()

            dbUtil.executeDML("update [tbl_t_adm_security_token] set  [logout]='true', [reason]=@p1 where [token]=@p2 ",
                          New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", IP_ADDR),
                                                 New dbUtil.sqlParam("@p2", row("token").ToString)}.ToList)
        Next
    End Sub

    Public Shared Function CreateToken(ByVal IP_ADDR As String, ByVal UID As String) As String
        Dim timeStamp As Date = Now
        Dim token As String = Security.SHA_Hash(Security.RandomNums() +
                                                IP_ADDR +
                                                UID +
                                                Guid.NewGuid().ToString +
                                                timeStamp)
        Dim doc As New XmlDocument

        securityToken.RejectPreviousSession(IP_ADDR, UID)

        'add token data
        dbUtil.executeDML("INSERT INTO [tbl_t_adm_security_token]([token], [ip_addr], [uid], [time_stamp], [logout], [reason]) " +
                          "Values (@p1, @p2, @p3, @p4, @p5, @p6)",
                           New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", token),
                                                  New dbUtil.sqlParam("@p2", IP_ADDR),
                                                  New dbUtil.sqlParam("@p3", UID),
                                                  New dbUtil.sqlParam("@p4", timeStamp),
                                                  New dbUtil.sqlParam("@p5", "false"),
                                                  New dbUtil.sqlParam("@p6", "")}.ToList)

        Return token
    End Function

    Public Shared Function HasMultipleSession(ByVal token As String) As String
        Dim ret As String = ""

        For Each row In dbUtil.executeQuery("Select [reason] from [tbl_t_adm_security_token] where [token]=@p1",
                                            New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", token)}.ToList()).Rows()
            ret = row("reason").ToString()
        Next

        Return ret
    End Function

    Public Shared Function ValidateToken(ByVal srcIP_ADDR As String, ByVal UID As String, ByVal Token As String) As Boolean

        Dim result As Boolean = False

        For Each row In dbUtil.executeQuery("Select [ip_addr], [uid], [logout] from [tbl_t_adm_security_token] where [token]=@p1",
                                            New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", Token)}.ToList()).Rows()

            If row("ip_addr").ToString = srcIP_ADDR And
               row("uid").ToString().ToLower().Trim() = UID.ToLower().Trim() And
               row("logout").ToString().ToUpper.Trim() = "FALSE" Then
                result = True
            End If
        Next

        Return result
    End Function

End Class