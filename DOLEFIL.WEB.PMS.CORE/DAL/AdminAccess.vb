Option Strict On
Option Explicit On

Imports System.Data.SqlClient
Imports System.Security.Principal

Module AdminAccess

    ' Note: This is the Data Access Layer for Admin Functions
    ' Use F12 to trace codes
    ' Terms to remember PMS/PMR is same
    ' By: Chikoy
    ' Happy debugging :) labyu
    ' 06/08/2018
    ' Walay try catch diri, do it on the business logic layer 

    ''' <summary>
    ''' This function gets the current evaluation year that is opened some queries use a modified query that does not need this
    ''' </summary>
    ''' <returns>Evaluation year</returns>
    Private Function GetEvalYear() As Structures.Response
        Dim evalYear As Structures.Response

        evalYear = sqlutil.executeQuery("SELECT EvalYear FROM tbl_pmr_t_Status WHERE Status like 'OPENED'")

        Return evalYear
    End Function

    ''' <summary>
    ''' This function gets the records of PMR review period
    ''' </summary>
    ''' <returns>Records of PMR Evaluatio</returns>
    Public Function GetPMRSeason() As Structures.Response
        Dim pmrseason As New Structures.Response
        pmrseason = sqlutil.executeQuery("SELECT evalyear, IsRecentlyClosed, status, ReviewDateFrom, ReviewDateTo, DueDate, AppYear FROM tbl_pmr_t_status")
        Return pmrseason
    End Function

    ''' <summary>
    ''' This function gets the review dats of a particular PMR review period
    ''' </summary>
    ''' <param name="evalYear">Evaluation year</param>
    ''' <param name="appYear">AppYear</param>
    ''' <returns>Review dates</returns>
    Public Function GetReviewDates(ByVal evalYear As String, ByVal appYear As String) As Structures.Response
        Dim reviewDates As Structures.Response
        reviewDates = sqlutil.executeQuery("SELECT [ReviewDateFrom], [ReviewDateTo], [DueDate] FROM tbl_pmr_t_status WHERE EvalYear = '" & evalYear & "' AND AppYear = '" & appYear & "'")
        Return reviewDates
    End Function

    ''' <summary>
    ''' This function gets record of employees with their access
    ''' and other information for use of the admin
    ''' </summary>
    ''' <returns>record of employees with their access
    ''' and other information for use of the admin</returns>
    Public Function GetEmployeesAccess() As Structures.Response
        Dim employees As New Structures.Response
        employees = sqlutil.executeQuery("SELECT [sID], EmpID, [uname], [LastName], [FirstName], b.GroupName, [UserGroup], LastLogon, LastLogout, isWithoutAd FROM tbl_t_adm_users a, tbl_t_adm_user_groups b WHERE a.UserGroup = b.ugroup_id")
        Return employees
    End Function

    ''' <summary>
    ''' This function gets the review information a particular PMR review period
    ''' or recently closed review period
    ''' </summary>
    ''' <returns>Review information</returns>
    Public Function GetReviewInfo() As Structures.Response
        Dim reviewinfo As New Structures.Response
        reviewinfo = sqlutil.executeQuery("SELECT ReviewDateFrom, ReviewDateTo, DueDate	FROM tbl_pmr_t_Status WHERE Status = 'OPENED' OR IsRecentlyClosed = 1")
        Return reviewinfo
    End Function

    ''' <summary>
    ''' This function gets the list of line managers
    ''' </summary>
    ''' <returns>List of line managers</returns>
    Public Function GetLineManagers() As Structures.Response
        Dim lineManagers As New Structures.Response
        lineManagers = sqlutil.executeQuery("SELECT EmpID, EmpName, SelfEmail FROM tbl_PMR_m_Employee")
        Return lineManagers
    End Function

    ''' <summary>
    ''' This function gets the list of divisions
    ''' </summary>
    ''' <returns>List of divisions</returns>
    Public Function GetDivisions() As Structures.Response
        Dim divisions As New Structures.Response
        divisions = sqlutil.executeQuery("SELECT DISTINCT DIVISION FROM tbl_PMR_m_employee")
        Return divisions
    End Function

    ''' <summary>
    ''' This functions gets the line managers of a particular employee
    ''' </summary>
    ''' <param name="empId"></param>
    ''' <returns>Line managers of a particular employee</returns>
    Public Function GetLineManagers(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim lineManagers As New Structures.Response
        Dim evalYear As New Structures.Response
        Dim evalYearParam As String

        evalYear = GetEvalYear()
        evalYearParam = evalYear.data.Rows(0)(0).ToString

        lineManagers = sqlutil.executeQuery("SELECT IDLineManager,LineManager,LineMgrEmail, IDLineManager2, LineManager2, LineMgr2Email FROM vw_Employees WHERE a.EmpID = '" & empId & "' AND EvalYear = '" & evalYearParam & "'")
        Return lineManagers
    End Function

    ''' <summary>
    ''' This functions gets the list of competencies
    ''' </summary>
    ''' <returns>List of competencies</returns>
    Public Function GetAllCompetencies() As Structures.Response
        Dim competencies As New Structures.Response
        competencies = sqlutil.executeQuery("SELECT CompetencyID, CompetencyName, CompetencyDesc, CompetencyType FROM tbl_PMR_m_Competencies Order by CompetencyType")
        Return competencies
    End Function

    ''' <summary>
    ''' This function gets the list of user groups
    ''' </summary>
    ''' <returns>List of user groups</returns>
    Public Function GetAllUserGroup() As Structures.Response
        Dim userGroup As New Structures.Response
        userGroup = sqlutil.executeQuery("SELECT [ugroup_id], [GroupName], [description] FROM tbl_t_adm_user_groups ORDER BY GroupName")
        Return userGroup
    End Function

    ''' <summary>
    ''' This function gets the list of modules
    ''' </summary>
    ''' <returns>List of modules</returns>
    Public Function GetAllModules() As Structures.Response
        Dim modules As New Structures.Response
        modules = sqlutil.executeQuery("SELECT * FROM tbl_t_adm_module_list")
        Return modules
    End Function

    ''' <summary>
    ''' This function gets the list of employees that are not added by the HR yet.
    ''' </summary>
    ''' <returns>List of employees that are not added by the HR yet.</returns>
    Public Function GetEmployeeNoInfo() As Structures.Response
        Dim employees As New Structures.Response
        ' employees = sqlutil.executeQuery("SELECT a.sID, a.EmpID, a.LastName, a.FirstName, a.uname FROM tbl_t_adm_users a WHERE a.sid not in(SELECT sid from tbl_PMR_m_Employee WHERE sid is not null)")
        employees = sqlutil.executeQuery("exec [sp_GetEmployeeNoInfo]")
        Return employees
    End Function

    ''' <summary>
    ''' This function gets the activity logs from the specified date
    ''' </summary>
    ''' <param name="fromDate">From date</param>
    ''' <param name="toDate">To date</param>
    ''' <returns>Activity logs from the specified date</returns>
    Public Function GetActivityLogs(ByVal fromDate As String, ByVal toDate As String) As Structures.Response
        Dim activityLogs As New Structures.Response
        activityLogs = sqlutil.executeQuery("SELECT * FROM tbl_PMR_t_Activity  WHERE LastUpdateDate >= '" & fromDate & "' AND LastUpdateDate <= '" & toDate & "'")
        Return activityLogs
    End Function

    ''' <summary>
    ''' This function clears modules from a user group
    ''' </summary>
    ''' <param name="userGroupId">Id of the user group</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function ClearUserGroupModules(ByVal userGroupId As String) As Structures.Response
        Dim modules As New Structures.Response
        modules = sqlutil.executeQuery("DELETE FROM tbl_t_adm_ugroup_priv WHERE ugroup_id = '" & userGroupId & "' ")
        Return modules
    End Function

    ''' <summary>
    ''' This function deletes a competency
    ''' </summary>
    ''' <param name="competencyId">id of the comptency</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteCompetency(ByVal competencyId As String) As Structures.Response
        Dim competency As New Structures.Response
        competency = sqlutil.executeQuery("Delete FROM tbl_PMR_m_Competencies WHERE CompetencyID = '" & competencyId & "' ")
        Return competency
    End Function

    ''' <summary>
    ''' This function deletes a module
    ''' </summary>
    ''' <param name="moduleId">Id of the module</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteModule(ByVal moduleId As String) As Structures.Response
        moduleId = moduleId.Replace("'", "''")
        Dim modules As New Structures.Response
        modules = sqlutil.executeQuery("DELETE FROM tbl_t_adm_module_list WHERE ID = '" & moduleId & "'")
        Return modules
    End Function

    ''' <summary>
    ''' This function gets the list of modules of a particular user group
    ''' </summary>
    ''' <param name="userGroupId"></param>
    ''' <returns>List of modules of a particular user group</returns>
    Public Function GetActiveModules(ByVal userGroupId As String) As Structures.Response
        userGroupId = userGroupId.Replace("'", "''")
        Dim modules As New Structures.Response
        modules = sqlutil.executeQuery("SELECT mod_id FROM tbl_t_adm_ugroup_priv WHERE ugroup_id = '" & userGroupId & "'")
        Return modules
    End Function

    ''' <summary>
    ''' This function gets the review url for the review period
    ''' Attached for the email as link for the reviewer.
    ''' </summary>
    ''' <param name="appYear">review period</param>
    ''' <returns>Returns the URL</returns>
    Public Function GetReviewUrl(ByVal appYear As String) As Structures.Response
        Dim reviewlink As New Structures.Response
        reviewlink = sqlutil.executeQuery("SELECT value FROM tbl_pmr_m_smtp WHERE appyear = '" & appYear & "' ")
        Return reviewlink
    End Function

    ''' <summary>
    ''' This function gets the email address of the HR assigned the PMR
    ''' </summary>
    ''' <returns>Email address of the HR assigned the PMR</returns>
    Public Function GetHRAddress() As Structures.Response
        Dim hraddress As New Structures.Response
        hraddress = sqlutil.executeQuery("SELECT value FROM tbl_pmr_m_smtp WHERE skey = 'HR1' OR skey = 'HR2' ORDER BY skey")
        Return hraddress
    End Function

    ''' <summary>
    ''' This function gets the monitoring email of PMR
    ''' </summary>
    ''' <returns>Monitoring email of PMR</returns>
    Public Function GetPMRMonitoringAddress() As Structures.Response
        Dim PMRMonitoring As New Structures.Response
        PMRMonitoring = sqlutil.executeQuery("SELECT value FROM tbl_pmr_m_smtp WHERE skey = 'PMRMONITORING'")
        Return PMRMonitoring
    End Function

    ''' <summary>
    ''' This function gets the AD of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>AD of a particular employee</returns>
    Public Function getAd(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim account As New Structures.Response
        account = sqlutil.executeQuery("SELECT ADAccount FROM tbl_PMR_m_Employee WHERE EmpID = '" & empId & "'")
        Return account
    End Function

    ''' <summary>
    ''' This function gets if the editflag is 1 or 0
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>gets if the editflag is 1 or 0</returns>
    Public Function CheckEditFlagPerEmp(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim editable As New Structures.Response
        editable = sqlutil.executeQuery("SELECT EditFlag FROM tbl_PMR_m_Employee WHERE EmpID = '" & empId & "'")
        Return editable
    End Function

    ''' <summary>
    ''' This function checks if the non-ad user is using the default password.
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' Please do not use. Labyu
    ''' </summary>
    ''' <param name="empId"></param>
    ''' <returns></returns>
    Public Function CheckIsDefaultPassword(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim isDefault As New Structures.Response
        isDefault = sqlutil.executeQuery("SELECT isDefault FROM tbl_t_adm_users WHERE EmpID = '" & empId & "'")
        Return isDefault
    End Function

    ''' <summary>
    ''' This function checks the PMR status of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>PMR status of a particular employee</returns>
    Public Function CheckPMRHeaderStatus(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim pmrStatus As New Structures.Response
        pmrStatus = sqlutil.executeQuery("SELECT status FROM tbl_PMR_t_Header WHERE EmpID = '" & empId & "' AND EvalYear = (SELECT EvalYear FROM tbl_pmr_t_Status WHERE Status = 'OPENED' OR IsRecentlyClosed = 1)")
        Return pmrStatus
    End Function

    ''' <summary>
    ''' This function gets the evaluation year and appyear that is opened
    ''' </summary>
    ''' <returns>evaluation year and appyear that is opened</returns>
    Public Function CheckPMSStatus() As Structures.Response
        Dim pmsStatus As New Structures.Response
        pmsStatus = sqlutil.executeQuery("SELECT EvalYear, AppYear FROM tbl_pmr_t_Status WHERE status = 'OPENED'")
        Return pmsStatus
    End Function

    ''' <summary>
    ''' This function gets the evaluation year and appyear that is recently closed
    ''' </summary>
    ''' <returns>evaluation year and appyear that is recently closed</returns>
    Public Function CheckIsPMRRecentlyClosed() As Structures.Response
        Dim pmr As New Structures.Response
        pmr = sqlutil.executeQuery("SELECT EvalYear, AppYear FROM tbl_pmr_t_Status WHERE IsRecentlyClosed = '1'")
        Return pmr
    End Function

    ''' <summary>
    ''' This function gets the employee list
    ''' </summary>
    ''' <returns>Employee list</returns>
    Public Function GetEmployees() As Structures.Response

        Dim employees As New Structures.Response
        Dim data As New DataTable

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()
            Dim cmd As New SqlCommand("sp_GetEmployees", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            Dim da As New SqlDataAdapter(cmd)
            da.Fill(data)

            If data.Rows.Count > 0 Then
                employees.err = "0"
                employees.data = data
            Else
                employees.err = "1"
            End If
            cnn.Close()

            Return employees
        End Using
        'Dim employees As New Structures.Response
        'employees = sqlutil.executeQuery("SELECT a.[EvalYear],a.[PMRStatus],a.[EmpID],a.[EmpName],a.[LastName],a.[FirstName],a.[HireDate],a.[JobLevel],a.[Position],a.[Department],a.[Division],a.[SelfEmail],a.[Sec1Rate],a.[Sec2Rate],a.[Sec3Rate],a.[PMRRate],a.[PMRRateText],a.[PMRCommentsEMP],a.[PMRCommentsMGR],a.[ADAccount],a.[LineManager],a.[LineManager2],a.[PMRSentDate],a.[App1DateOfApproval],a.[App2DateOfApproval],a.[IDLineManager],a.[LineManagerEmail],a.[IDLineManager2],a.[LineManager2Email],BUGroup,UserDefined3 FROM vw_Employees a WHERE a.EvalYear = (SELECT EvalYear FROM tbl_pmr_t_Status WHERE Status = 'OPENED' OR IsRecentlyClosed = 1)")
        'Return employees
    End Function

    ''' <summary>
    ''' This function gets all the modules
    ''' </summary>
    ''' <returns>All the modules</returns>
    Public Function GetModules() As Structures.Response
        Dim modules As New Structures.Response
        modules = sqlutil.executeQuery("SELECT * FROM tbl_t_adm_module_list")
        Return modules
    End Function

    ''' <summary>
    ''' This function gets the approval dates for a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>the approval dates for a particular employee</returns>
    Public Function GetApprovalDates(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim dates As New Structures.Response
        dates = sqlutil.executeQuery("SELECT  PMRSentDate, App1DateOfApproval, App2DateOfApproval FROM tbl_PMR_t_Header WHERE EmpID = '" & empId & "'")
        Return dates
    End Function
    ''' <summary>
    ''' This function links a module to sa user group
    ''' </summary>
    ''' <param name="userGroupId">User group ID</param>
    ''' <param name="moduleId">Module ID</param>
    Public Sub SavePerModule(ByVal userGroupId As String, ByVal moduleId As String)
        dbUtil.executeQuery("INSERT INTO tbl_t_adm_ugroup_priv(ugroup_id, mod_id) VALUES ('" & userGroupId & "', '" & moduleId & "')")
    End Sub

    ''' <summary>
    ''' This function resets approval dates
    ''' when the pmr is returned to ratee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    Public Sub ResetApprovalDates(ByVal empId As String)
        dbUtil.executeQuery("UPDATE tbl_PMR_t_Header SET App1DateOfApproval = null, App2DateOfApproval = null, PMRSentDate = null WHERE EmpID = '" & empId & "' ")
    End Sub

    ''' <summary>
    ''' This function updates the pmr sent date
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    Public Sub UpdatePMRSentDate(ByVal empId As String)
        dbUtil.executeQuery("UPDATE tbl_PMR_t_Header SET PMRSentDate = GETDATE() WHERE EmpID = '" & empId & "'")
    End Sub

    ''' <summary>
    ''' This function updates the approval date of line 1 to a particular ratee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    Public Sub UpdateApprovalDateLine1(ByVal empId As String)
        dbUtil.executeQuery("UPDATE tbl_PMR_t_Header SET App1DateOfApproval = GETDATE() WHERE EmpID = '" & empId & "'")
    End Sub

    ''' <summary>
    ''' This function updates the approval date of line 2 to a particular ratee
    ''' </summary>
    ''' <param name="empId"></param>
    Public Sub UpdateApprovalDateLine2(ByVal empId As String)
        dbUtil.executeQuery("UPDATE tbl_PMR_t_Header SET App2DateOfApproval = GETDATE() WHERE EmpID = '" & empId & "'")
    End Sub

    ''' <summary>
    ''' This functions checks if the account exist
    ''' then returns the information of that particular employee
    ''' </summary>
    ''' <param name="adAccount">AD Account</param>
    ''' <returns>Information of a particular employee</returns>
    Public Function CheckAccount(ByVal adAccount As String) As Structures.Response
        Dim account As New Structures.Response
        Dim data As New DataTable

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()
            Dim cmd As New SqlCommand("sp_CheckAccount", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@ADAccount", adAccount)
            Dim da As New SqlDataAdapter(cmd)
            da.Fill(data)

            If data.Rows.Count > 0 Then
                account.err = "0"
                account.data = data
            Else
                account.err = "1"
            End If
            cnn.Close()

            Return account
        End Using
    End Function

    ''' <summary>
    ''' This function gets all the public modules
    ''' </summary>
    ''' <returns>Public modules</returns>
    Public Function GetPublicModules() As Structures.Response
        Dim modules As New Structures.Response
        modules = sqlutil.executeQuery("SELECT id FROM tbl_t_adm_module_list WHERE IsPublic = 1")
        Return modules
    End Function

    ''' <summary>
    ''' This function gets all the private modules linked to a particular employee
    ''' </summary>
    ''' <param name="SID">SID</param>
    ''' <returns>private modules linked to a particular employee</returns>
    Public Function GetPrivateModules(ByVal SID As String) As Structures.Response
        Dim modules As New Structures.Response
        modules = sqlutil.executeQuery("Select ltrim([mod_id]) from vwAdmUserPrivillege where sid='" & SID & "'")
        Return modules
    End Function

    ''' <summary>
    ''' This function activates or deactivates a competency
    ''' This function is deprecated
    ''' </summary>
    ''' <param name="competencyId">Competency ID</param>
    ''' <param name="competencyStatus">Status 1 or 0</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function CompetencyActDeact(ByVal competencyId As String, ByVal competencyStatus As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_CompetencyActDeact", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@CompetencyID", competencyId)
            cmd.Parameters.AddWithValue("@competencyStatus", competencyStatus)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function opens an review period
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <param name="appYear">AppYear</param>
    ''' <param name="reviewDateFrom">Review Date From</param>
    ''' <param name="reviewDateTo">Review Date To</param>
    ''' <param name="dueDate">Due Date</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function OpenPMR(ByVal evalYear As String, ByVal appYear As String, ByVal reviewDateFrom As String, ByVal reviewDateTo As String, dueDate As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_OpenPMR", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@evalYear", evalYear)
            cmd.Parameters.AddWithValue("@appYear", appYear)
            cmd.Parameters.AddWithValue("@reviewDateFrom", reviewDateFrom)
            cmd.Parameters.AddWithValue("@reviewDateTo", reviewDateTo)
            cmd.Parameters.AddWithValue("@dueDate", dueDate)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function closes a review period
    ''' </summary>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function ClosePMR() As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_ClosePMR", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function updates HR Emails
    ''' </summary>
    ''' <param name="hr1email">HR Email for DIRECTOR(Miss Julie)</param>
    ''' <param name="hr2email">HR Email for Supervisor(Ma'am Angel)</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateHREmail(ByVal hr1email As String, hr2email As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdateHREmail", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@hr1email", hr1email)
            cmd.Parameters.AddWithValue("@hr2email", hr2email)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function updates the edit flag of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="isEditable">1 if to active 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateEditFlagPerEmp(ByVal empId As String, ByVal isEditable As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdateEditFlagPerEmp", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@isEditable", isEditable)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function updates the edit flag of a particular division
    ''' </summary>
    ''' <param name="division">Division</param>
    ''' <param name="isEditable">1 if to active 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateEditFlagPerDivision(ByVal division As String, ByVal isEditable As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdateEditFlagPerDivision", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@division", division)
            cmd.Parameters.AddWithValue("@isEditable", isEditable)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function changes the password for non-ad users
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <param name="oldPassword">Old password</param>
    ''' <param name="newPassword">New password</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function ChangePasswordNoAD(ByVal sid As String, ByVal oldPassword As String, ByVal newPassword As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_ChangePasswordNoAD", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@sid", sid)
            cmd.Parameters.AddWithValue("@oldPassword", oldPassword)
            cmd.Parameters.AddWithValue("@newPassword", newPassword)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function logs a certain action to activity logs
    ''' </summary>
    ''' <param name="username">Username</param>
    ''' <param name="action">Action</param>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="loginName">Login name</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function AddTrail(ByVal username As String, ByVal action As String, ByVal empId As String, ByVal loginName As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_AddTrail", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@SamAccountName", username)
            cmd.Parameters.AddWithValue("@action", action)
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@LoginName", loginName)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function initializes employee goals for newly added employees 1 IDP and 1 Goal
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function InitEmpGoal(ByVal empId As String, ByVal evalYear As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_InitEmpGoal", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@evalYear", evalYear)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function initializes headers for employees of the previous year 
    ''' to a new evaluation year
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function InitNewYearHeader(ByVal evalYear As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_InitNewYearHeader", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@evalYear", evalYear)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function deletes the record of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteEmployee(ByVal empId As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_DeleteEmployeeRecord", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function checks if the user has competencies already saved for year-end review
    ''' if not other function initializes the default competencies
    ''' </summary>
    ''' <param name="empId"></param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function IfCompetencyExist(ByVal empId As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_IfCompetencyExist", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()
            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function updates the access of a particular employee
    ''' </summary>
    ''' <param name="SID">SID</param>
    ''' <param name="userName">Username</param>
    ''' <param name="firstName">First name</param>
    ''' <param name="lastName">Last name</param>
    ''' <param name="userGroup">User group</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateEmployeeAccess(ByVal SID As String, ByVal userName As String, ByVal firstName As String, ByVal lastName As String, ByVal userGroup As String, ByVal empId As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdateEmployeeAccess", cnn)
            cmd.CommandType = CommandType.StoredProcedure

            cmd.Parameters.AddWithValue("@SID", SID)
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@lastName", lastName)
            cmd.Parameters.AddWithValue("@firstName", firstName)
            cmd.Parameters.AddWithValue("@userGroup", userGroup)
            cmd.Parameters.AddWithValue("@userName", userName)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using

    End Function

    ''' <summary>
    ''' This function saves a user with AD to users table
    ''' Disregard the GoalsAccount this is the previous name of the table :D
    ''' </summary>
    ''' <param name="SID">SID</param>
    ''' <param name="username">Username</param>
    ''' <param name="firstName">First name</param>
    ''' <param name="lastName">Last name</param>
    ''' <param name="userGroup">User group</param>
    ''' <param name="createdBy">Created by</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveToGoalsAccount(ByVal SID As String, ByVal username As String, ByVal firstName As String, ByVal lastName As String, ByVal userGroup As String, ByVal createdBy As String, ByVal empId As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveUserAccount", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@SID", SID)
            cmd.Parameters.AddWithValue("@Username", username)
            cmd.Parameters.AddWithValue("@firstName", firstName)
            cmd.Parameters.AddWithValue("@lastName", lastName)
            cmd.Parameters.AddWithValue("@userGroup", userGroup)
            cmd.Parameters.AddWithValue("@createdBy", createdBy)
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function



    ''' <summary>
    ''' This function saves a user with AD to users table
    ''' Disregard the GoalsAccount this is the previous name of the table :D
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <param name="username">Username</param>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="firstName">First name</param>
    ''' <param name="lastName">Last name</param>
    ''' <param name="userGroup">User group</param>
    ''' <param name="password">Password</param>
    ''' <param name="createdBy">Created By</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveToGoalsAccountNoAD(ByVal sid As String, ByVal username As String, ByVal empId As String, ByVal firstName As String, ByVal lastName As String, ByVal userGroup As String, ByVal password As String, ByVal createdBy As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveUserAccountNoAD", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@sid", sid)
            cmd.Parameters.AddWithValue("@username", username)
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@firstName", firstName)
            cmd.Parameters.AddWithValue("@lastName", lastName)
            cmd.Parameters.AddWithValue("@createdBy", createdBy)
            cmd.Parameters.AddWithValue("@userGroup", userGroup)
            cmd.Parameters.AddWithValue("@password", password)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function updates the records of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="lastName">Last name</param>
    ''' <param name="firstName">First name</param>
    ''' <param name="hireDate">Hire date</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="position">Position</param>
    ''' <param name="department">Department</param>
    ''' <param name="division">Division</param>
    ''' <param name="selfEmail">Self-email</param>
    ''' <param name="adAccount">AD username</param>
    ''' <param name="idLineManager1">ID of 1st line manager</param>
    ''' <param name="idLineManager2">ID of 2nd line manager</param>
    ''' <param name="nameLineManager1">Name of 1st line manager</param>
    ''' <param name="nameLineManager2">Name of 2nd line manager</param>
    ''' <param name="emailLineManager1">Email of 1st line manager</param>
    ''' <param name="emailLineManager2">Email of 2nd line manager</param>
    ''' <param name="username">Username</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateEmployeeDetails(ByVal empId As String, ByVal lastName As String, ByVal firstName As String, ByVal hireDate As String, ByVal jobLevel As String, ByVal position As String, ByVal department As String,
                                          ByVal division As String, ByVal selfEmail As String, ByVal adAccount As String, ByVal idLineManager1 As String, ByVal idLineManager2 As String, ByVal nameLineManager1 As String, ByVal nameLineManager2 As String, ByVal emailLineManager1 As String, ByVal emailLineManager2 As String, ByVal username As String, ByVal BUGroup As String, ByVal session As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdateEmployeeDetails", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@lastName", lastName)
            cmd.Parameters.AddWithValue("@firstName", firstName)
            cmd.Parameters.AddWithValue("@hireDate", hireDate)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@position", position)
            cmd.Parameters.AddWithValue("@department", department)
            cmd.Parameters.AddWithValue("@division", division)
            cmd.Parameters.AddWithValue("@selfemail", selfEmail)
            cmd.Parameters.AddWithValue("@adAccount", adAccount)
            cmd.Parameters.AddWithValue("@idLineManager1", idLineManager1)
            cmd.Parameters.AddWithValue("@NameLineManager1", nameLineManager1)
            cmd.Parameters.AddWithValue("@emailLineManager1", emailLineManager1)
            cmd.Parameters.AddWithValue("@idLineManager2", idLineManager2)
            cmd.Parameters.AddWithValue("@NameLineManager2", nameLineManager2)
            cmd.Parameters.AddWithValue("@emailLineManager2", emailLineManager2)
            cmd.Parameters.AddWithValue("@lastUpdate", username)
            cmd.Parameters.AddWithValue("@BUGroup", BUGroup)
            cmd.Parameters.AddWithValue("@session", session)

            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using

    End Function

    ''' <summary>
    ''' This function adds a competency
    ''' </summary>
    ''' <param name="competencyType">Competency type</param>
    ''' <param name="competencyName">Competency name</param>
    ''' <param name="competencyDesc">Description of the competency</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function AddCompetency(ByVal competencyType As String, ByVal competencyName As String, ByVal competencyDesc As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_AddCompetency", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@competencyType", competencyType)
            cmd.Parameters.AddWithValue("@competencyName", competencyName)
            cmd.Parameters.AddWithValue("@competencyDesc", competencyDesc)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function saves a module
    ''' </summary>
    ''' <param name="username">Username</param>
    ''' <param name="moduleId">Module ID</param>
    ''' <param name="filePath">FilePath</param>
    ''' <param name="moduleName">Module name</param>
    ''' <param name="moduleDescription">Module description</param>
    ''' <param name="isPublic">1 if public 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveModule(ByVal username As String, ByVal moduleId As String, ByVal filePath As String, ByVal moduleName As String, ByVal moduleDescription As String, ByVal isPublic As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveModule", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@username", username)
            cmd.Parameters.AddWithValue("@moduleId", moduleId)
            cmd.Parameters.AddWithValue("@moduleName", moduleName)
            cmd.Parameters.AddWithValue("@moduleDescription", moduleDescription)
            cmd.Parameters.AddWithValue("@filePath", filePath)
            cmd.Parameters.AddWithValue("@isPublic", isPublic)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function saves a user group
    ''' </summary>
    ''' <param name="userGroupId">User group ID</param>
    ''' <param name="userGroup">User group name</param>
    ''' <param name="userGroupDescription">User group description</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveUserGroup(ByVal userGroupId As String, ByVal userGroup As String, ByVal userGroupDescription As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveUserGroup", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@userGroupId", userGroupId)
            cmd.Parameters.AddWithValue("@userGroup", userGroup)
            cmd.Parameters.AddWithValue("@userGroupDescription", userGroupDescription)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function deletes a user group
    ''' </summary>
    ''' <param name="userTypeId">User group ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteUserType(ByVal userTypeId As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_DeleteUserType", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@userTypeId", userTypeId)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This functions delete a user
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteUser(ByVal sid As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_DeleteUser", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@sid", sid)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function resets the password of a non-ad user
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function ResetPassword(ByVal sid As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_ResetPassword", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@sid", sid)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function updates competency details
    ''' </summary>
    ''' <param name="competencyId">Competency ID</param>
    ''' <param name="competencyType">Competency Type</param>
    ''' <param name="competencyName">Competency Name</param>
    ''' <param name="competencyDesc">Competency Description</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateCompetency(ByVal competencyId As String, ByVal competencyType As String, ByVal competencyName As String, ByVal competencyDesc As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdateCompetency", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@CompetencyID", competencyId)
            cmd.Parameters.AddWithValue("@competencyType", competencyType)
            cmd.Parameters.AddWithValue("@competencyName", competencyName)
            cmd.Parameters.AddWithValue("@competencyDesc", competencyDesc)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function adds an employee record to a particular user
    ''' </summary>
    ''' <param name="SID">SID</param>
    ''' <param name="evalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="lastName">Last name</param>
    ''' <param name="firstName">First name</param>
    ''' <param name="hireDate">Hire date</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="position">Position</param>
    ''' <param name="department">Department</param>
    ''' <param name="division">Division</param>
    ''' <param name="selfEmail">Self-email</param>
    ''' <param name="adAccount">AD account</param>
    ''' <param name="idLineManager1">ID of 1st line manager</param>
    ''' <param name="idLineManager2">ID of 2nd line manager</param>
    ''' <param name="nameLineManager1">Name of 1st line manager</param>
    ''' <param name="nameLineManager2">Name of 2nd line manager</param>
    ''' <param name="emailLineManager1">Email of 1st line manager</param>
    ''' <param name="emailLineManager2">Email of 2nd line manager</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function AddEmployee(ByVal SID As String, ByVal evalYear As String, ByVal empId As String, ByVal lastName As String, ByVal firstName As String, ByVal hireDate As String, ByVal jobLevel As String, ByVal position As String, ByVal department As String, ByVal division As String, ByVal selfEmail As String, ByVal adAccount As String, ByVal idLineManager1 As String, ByVal idLineManager2 As String, ByVal nameLineManager1 As String, ByVal nameLineManager2 As String, ByVal emailLineManager1 As String, ByVal emailLineManager2 As String, ByVal BUGroup As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_AddEmployee", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@sid", SID)
            cmd.Parameters.AddWithValue("@evalYear", evalYear)
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@lastName", lastName)
            cmd.Parameters.AddWithValue("@firstName", firstName)
            cmd.Parameters.AddWithValue("@hireDate", hireDate)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@position", position)
            cmd.Parameters.AddWithValue("@department", department)
            cmd.Parameters.AddWithValue("@division", division)
            cmd.Parameters.AddWithValue("@selfemail", selfEmail)
            cmd.Parameters.AddWithValue("@adAccount", adAccount)
            cmd.Parameters.AddWithValue("@idLineManager1", idLineManager1)
            cmd.Parameters.AddWithValue("@NameLineManager1", nameLineManager1)
            cmd.Parameters.AddWithValue("@emailLineManager1", emailLineManager1)
            cmd.Parameters.AddWithValue("@idLineManager2", idLineManager2)
            cmd.Parameters.AddWithValue("@NameLineManager2", nameLineManager2)
            cmd.Parameters.AddWithValue("@emailLineManager2", emailLineManager2)
            cmd.Parameters.AddWithValue("@BUGroup", BUGroup)

            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using

    End Function

    ''' <summary>
    ''' This function checks if the employee exist.
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if exist and 0 if not</returns>
    Public Function CheckEmployee(ByVal empId As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_CheckEmployee", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function updates PMR Status
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="pmsStatus">PMR Status</param>
    ''' <param name="lastUpdate">Username</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdatePMRStatus(ByVal empId As String, ByVal pmsStatus As String, lastUpdate As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdatePMRStatus", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@pmrStatus", pmsStatus)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    Public Function UpdatePMRStatusWithNotif(ByVal empId As String, ByVal eEmpId As String, ByVal eAd As String, eAdL1 As String, eAdL2 As String, pmsStatus As String, lastUpdate As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdatePMRStatusWithNotif", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.AddWithValue("@eEmpId", eEmpId)
            cmd.Parameters.AddWithValue("@eAd", eAd)
            cmd.Parameters.AddWithValue("@eAdL1", eAdL1)
            cmd.Parameters.AddWithValue("@eAdL2", eAdL2)
            cmd.Parameters.AddWithValue("@pmrStatus", pmsStatus)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This functions checks the credentials of non-ad users
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="username">Username</param>
    ''' <param name="password">Password</param>
    ''' <returns>1 if successful if not</returns>
    Public Function CheckCredentialsNoAD(ByVal username As String, password As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_CheckCredentialsNoAD", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@username", username)
            cmd.Parameters.AddWithValue("@password", password)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

End Module