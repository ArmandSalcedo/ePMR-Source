Public Class ApproverUtility

    Public Shared Function validateApprovalCode(ByVal SID As String, ByVal ApprovalCode As String) As Boolean
        Dim ret As Boolean = False

        'For Each row In dbUtil.executeQuery("select  approvalCode from tbl_t_adm_users where [sid] = @p1", _
        '                                     New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", SID)}.ToList).Rows()
        For Each row In dbUtil.executeQuery("select  approvalCode from tbl_t_adm_users where [sid] = '" + SID + "'").Rows()
            If row("approvalCode").ToString().ToLower().Trim() = Security.SHA_Hash(ApprovalCode.Trim()).ToLower().Trim() Then
                ret = True
                Exit For
            End If
        Next

        Return ret
    End Function

End Class