Option Explicit On
Option Strict On

Imports System.Net.Mail
Imports System.Reflection

Public Module AdminModule

    ' Note: This is the Business Logic Layer for Admin Functions
    ' Use F12 to trace codes
    ' Terms to remember PMS/PMR is same
    ' By: Chikoy
    ' Happy debugging :) labyu
    ' 06/08/2018

    ''' <summary>
    ''' Clears modules assigned to a user group
    ''' </summary>
    ''' <param name="userGroupId"> User group ID</param>
    ''' <returns>Clear status 1 if successful 0 if not</returns>
    Public Function ClearUserGroupModules(ByVal userGroupId As String) As Structures.Response
        Dim clearStatus As Structures.Response
        Try
            clearStatus = AdminAccess.ClearUserGroupModules(userGroupId)
            clearStatus.status = "1"
        Catch ex As Exception
            Throw
            clearStatus.status = "0"
        End Try
        Return clearStatus
    End Function

    ''' <summary>
    ''' This function deletes a competency
    ''' </summary>
    ''' <param name="competencyId">id of the comptency</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteCompetency(ByVal competencyId As String) As Structures.Response
        Dim competency As New Structures.Response

        Try
            competency = AdminAccess.DeleteCompetency(competencyId)
            competency.status = "1"
        Catch ex As Exception
            competency.status = "0"
        End Try

        Return competency
    End Function

    ''' <summary>
    ''' This function deletes a module
    ''' </summary>
    ''' <param name="moduleId">Id of the module</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteModule(ByVal moduleId As String) As Structures.Response
        Dim deleteModuleStatus As Structures.Response
        Try
            deleteModuleStatus = AdminAccess.DeleteModule(moduleId)
            deleteModuleStatus.status = "1"
        Catch ex As Exception
            Throw
            deleteModuleStatus.status = "0"
        End Try
        Return deleteModuleStatus
    End Function

    ''' <summary>
    ''' This function gets the employee list
    ''' </summary>
    ''' <returns>Employee list</returns>
    Public Function GetEmployees() As Structures.Response
        Dim employees As Structures.Response
        Try
            employees = AdminAccess.GetEmployees()
            employees.status = "1"
        Catch ex As Exception
            Throw
            employees.status = "0"
        End Try
        Return employees
    End Function

    ''' <summary>
    ''' This function gets the records of PMR review period
    ''' </summary>
    ''' <returns>Records of PMR Evaluatio</returns>
    Public Function GetPMRSeason() As Structures.Response
        Dim pmrseason As Structures.Response
        Try
            pmrseason = AdminAccess.GetPMRSeason()
            pmrseason.status = "1"
        Catch ex As Exception
            Throw
            pmrseason.status = "0"
        End Try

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
        Try
            reviewDates = AdminAccess.GetReviewDates(evalYear, appYear)
            reviewDates.status = "1"
        Catch ex As Exception
            Throw
            reviewDates.status = "0"
        End Try

        Return reviewDates
    End Function

    ''' <summary>
    ''' This function gets all the modules
    ''' </summary>
    ''' <returns>All the modules</returns>
    Public Function GetModules() As Structures.Response
        Dim modules As Structures.Response
        Try
            modules = AdminAccess.GetModules()
            modules.status = "1"
        Catch ex As Exception
            Throw
            modules.status = "0"
        End Try
        Return modules
    End Function

    ''' <summary>
    ''' This function gets the approval dates for a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>the approval dates for a particular employee</returns>
    Public Function GetApprovalDates(ByVal empId As String) As Structures.Response
        Dim dates As Structures.Response
        Try
            dates = AdminAccess.GetApprovalDates(empId)
            dates.status = "1"
        Catch ex As Exception
            Throw
            dates.status = "0"
        End Try
        Return dates
    End Function

    ''' <summary>
    ''' This function gets record of employees with their access
    ''' and other information for use of the admin
    ''' </summary>
    ''' <returns>record of employees with their access
    ''' and other information for use of the admin</returns>
    Public Function GetEmployeesAccess() As Structures.Response
        Dim access As Structures.Response
        Try
            access = AdminAccess.GetEmployeesAccess()
            access.status = "1"
        Catch ex As Exception
            Throw
            access.status = "0"
        End Try
        Return access
    End Function

    ''' <summary>
    ''' This function gets the review information a particular PMR review period
    ''' or recently closed review period
    ''' </summary>
    ''' <returns>Review information</returns>
    Public Function GetReviewInfo() As Structures.Response
        Dim reviewinfo As Structures.Response
        Try
            reviewinfo = AdminAccess.GetReviewInfo()
            reviewinfo.status = "1"
        Catch ex As Exception
            Throw
            reviewinfo.status = "0"
        End Try
        Return reviewinfo
    End Function

    ''' <summary>
    ''' This function gets the review url for the review period
    ''' Attached for the email as link for the reviewer.
    ''' </summary>
    ''' <param name="appYear">review period</param>
    ''' <returns>Returns the URL</returns>
    Public Function GetReviewUrl(ByVal appYear As String) As Structures.Response
        Dim reviewUrl As Structures.Response
        Try
            reviewUrl = AdminAccess.GetReviewUrl(appYear)
            reviewUrl.status = "1"
        Catch ex As Exception
            Throw
            reviewUrl.status = "0"
        End Try
        Return reviewUrl

    End Function

    ''' <summary>
    ''' This function gets the email address of the HR assigned the PMR
    ''' </summary>
    ''' <returns>Email address of the HR assigned the PMR</returns>
    Public Function GetHRAddress() As Structures.Response
        Dim hraddress As Structures.Response

        Try
            hraddress = AdminAccess.GetHRAddress()
            hraddress.status = "1"
        Catch ex As Exception
            Throw
            hraddress.status = "0"
        End Try

        Return hraddress
    End Function

    ''' <summary>
    ''' This function gets the monitoring email of PMR
    ''' </summary>
    ''' <returns>Monitoring email of PMR</returns>
    Public Function GetPMRMonitoringAddress() As Structures.Response
        Dim PMRMonitoring As New Structures.Response

        Try
            PMRMonitoring = AdminAccess.GetPMRMonitoringAddress()
            PMRMonitoring.status = "1"
        Catch ex As Exception
            Throw
            PMRMonitoring.status = "0"
        End Try
        Return PMRMonitoring
    End Function

    ''' <summary>
    ''' This function gets the list of line managers
    ''' </summary>
    ''' <returns>List of line managers</returns>
    Public Function GetLineManagers() As Structures.Response
        Dim lineManagers As Structures.Response

        Try
            lineManagers = AdminAccess.GetLineManagers()
            lineManagers.status = "1"
        Catch ex As Exception
            Throw
            lineManagers.status = "0"
        End Try
        Return lineManagers

    End Function

    ''' <summary>
    ''' This function gets the list of divisions
    ''' </summary>
    ''' <returns>List of divisions</returns>
    Public Function GetDivisions() As Structures.Response
        Dim divisions As Structures.Response

        Try
            divisions = AdminAccess.GetDivisions()
            divisions.status = "1"
        Catch ex As Exception
            Throw
            divisions.status = "0"
        End Try
        Return divisions
    End Function

    ''' <summary>
    ''' This functions gets the list of competencies
    ''' </summary>
    ''' <returns>List of competencies</returns>
    Public Function GetAllCompetencies() As Structures.Response
        Dim competencies As Structures.Response
        Try
            competencies = AdminAccess.GetAllCompetencies()
            competencies.status = "1"
        Catch ex As Exception
            Throw
            competencies.status = "0"
        End Try
        Return competencies
    End Function

    ''' <summary>
    ''' This function gets the list of user groups
    ''' </summary>
    ''' <returns>List of user groups</returns>
    Public Function GetAllUserGroup() As Structures.Response
        Dim UserGroup As Structures.Response
        Try
            UserGroup = AdminAccess.GetAllUserGroup()
            UserGroup.status = "1"
        Catch ex As Exception
            Throw
            UserGroup.status = "0"
        End Try
        Return UserGroup
    End Function

    ''' <summary>
    ''' This function gets the list of modules
    ''' </summary>
    ''' <returns>List of modules</returns>
    Public Function GetAllModules() As Structures.Response
        Dim modules As Structures.Response
        Try
            modules = AdminAccess.GetAllModules()
            modules.status = "1"
        Catch ex As Exception
            Throw
            modules.status = "0"
        End Try
        Return modules
    End Function

    ''' <summary>
    ''' This function gets the list of employees that are not added by the HR yet.
    ''' </summary>
    ''' <returns>List of employees that are not added by the HR yet.</returns>
    Public Function GetEmployeeNoInfo() As Structures.Response
        Dim employees As New Structures.Response
        Try
            employees = AdminAccess.GetEmployeeNoInfo()
            employees.status = "1"
        Catch ex As Exception
            employees.status = "0"
        End Try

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
        Try
            activityLogs = AdminAccess.GetActivityLogs(fromDate, toDate)
            activityLogs.status = "1"
        Catch ex As Exception
            activityLogs.status = "0"
        End Try
        Return activityLogs
    End Function

    ''' <summary>
    ''' This function gets the list of modules of a particular user group
    ''' </summary>
    ''' <param name="userGroupId"></param>
    ''' <returns>List of modules of a particular user group</returns>
    Public Function GetActiveModules(ByVal userGroupId As String) As Structures.Response
        Dim modules As Structures.Response
        Try
            modules = AdminAccess.GetActiveModules(userGroupId)
            modules.status = "1"
        Catch ex As Exception
            Throw
            modules.status = "0"
        End Try
        Return modules
    End Function

    ''' <summary>
    ''' This function gets the list of line managers
    ''' </summary>
    ''' <returns>List of line managers</returns>
    Public Function GetLineManagers(ByVal EmpId As String) As Structures.Response
        Dim lineManagers As Structures.Response

        Try
            lineManagers = AdminAccess.GetLineManagers(EmpId)
            lineManagers.status = "1"
        Catch ex As Exception
            Throw
            lineManagers.status = "0"
        End Try
        Return lineManagers

    End Function

    ''' <summary>
    ''' This functions checks if the account exist
    ''' then returns the information of that particular employee
    ''' </summary>
    ''' <param name="adAccount">AD Account</param>
    ''' <returns>Information of a particular employee</returns>
    Public Function CheckAccount(ByVal adAccount As String) As Structures.Response
        Dim account As Structures.Response
        Try
            account = AdminAccess.CheckAccount(adAccount)
            account.status = "1"
        Catch ex As Exception
            Throw
            account.status = "0"
        End Try
        Return account
    End Function

    ''' <summary>
    ''' This function gets all the public modules
    ''' </summary>
    ''' <returns>Public modules</returns>
    Public Function GetPublicModules() As Structures.Response
        Dim modules As Structures.Response
        Try
            modules = AdminAccess.GetPublicModules()
            modules.status = "1"
        Catch ex As Exception
            Throw
            modules.status = "0"
        End Try
        Return modules
    End Function

    ''' <summary>
    ''' This function gets all the private modules linked to a particular employee
    ''' </summary>
    ''' <param name="SID">SID</param>
    ''' <returns>private modules linked to a particular employee</returns>
    Public Function GetPrivateModules(ByVal SID As String) As Structures.Response
        Dim modules As Structures.Response
        Try
            modules = AdminAccess.GetPrivateModules(SID)
            modules.status = "1"
        Catch ex As Exception
            Throw
            modules.status = "0"
        End Try

        Return modules
    End Function

    ''' <summary>
    ''' This function gets if the editflag is 1 or 0
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>gets if the editflag is 1 or 0</returns>
    Public Function CheckEditFlagPerEmp(ByVal empId As String) As Structures.Response
        Dim editable As Structures.Response
        Try
            editable = AdminAccess.CheckEditFlagPerEmp(empId)
            editable.status = "1"
        Catch ex As Exception
            Throw
            editable.status = "0"
        End Try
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
        Dim isDefault As Structures.Response
        Try
            isDefault = AdminAccess.CheckIsDefaultPassword(empId)
            isDefault.status = "1"
        Catch ex As Exception
            Throw
            isDefault.status = "0"
        End Try
        Return isDefault
    End Function

    ''' <summary>
    ''' This function gets the AD of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>AD of a particular employee</returns>
    Public Function GetAd(ByVal empId As String) As Structures.Response
        Dim account As Structures.Response
        Try
            account = AdminAccess.getAd(empId)
            account.status = "1"
        Catch ex As Exception
            Throw
            account.status = "0"
        End Try
        Return account
    End Function

    ''' <summary>
    ''' This function checks the PMR status of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>PMR status of a particular employee</returns>
    Public Function CheckPMRHeaderStatus(ByVal empId As String) As Structures.Response
        Dim pmrStatus As Structures.Response
        Try
            pmrStatus = AdminAccess.CheckPMRHeaderStatus(empId)
            pmrStatus.status = "1"
        Catch ex As Exception
            Throw
            pmrStatus.status = "0"
        End Try
        Return pmrStatus
    End Function

    ''' <summary>
    ''' This function gets the evaluation year and appyear that is opened
    ''' </summary>
    ''' <returns>evaluation year and appyear that is opened</returns>
    Public Function CheckPMSStatus() As Structures.Response
        Dim pmsStatus As Structures.Response

        Try
            pmsStatus = AdminAccess.CheckPMSStatus()
            pmsStatus.status = "1"
        Catch ex As Exception
            pmsStatus.status = "0"
            Throw
        End Try

        Return pmsStatus
    End Function

    ''' <summary>
    ''' This function gets the evaluation year and appyear that is recently closed
    ''' </summary>
    ''' <returns>evaluation year and appyear that is recently closed</returns>
    Public Function CheckIsPMRRecentlyClosed() As Structures.Response
        Dim pmr As Structures.Response

        Try
            pmr = AdminAccess.CheckIsPMRRecentlyClosed()
            pmr.status = "1"
        Catch ex As Exception
            pmr.status = "0"
            Throw
        End Try

        Return pmr
    End Function

    ''' <summary>
    ''' This function gets the windows username
    ''' update: gets ip
    ''' 2nd update: gets remote username
    ''' </summary>
    ''' <returns>IP address of a particular user</returns>
    Public Function GetWindowsUsername() As String

        Dim userName As String
        Try
            userName = HttpContext.Current.Request.ServerVariables("REMOTE_ADDR")
            Return dnsUtil.getHostName(userName)
        Catch ex As Exception
            userName = ""
            Return userName
        End Try

    End Function

    ''' <summary>
    ''' This function activates or deactivates a competency
    ''' This function is deprecated
    ''' </summary>
    ''' <param name="competencyId">Competency ID</param>
    ''' <param name="competencyStatus">Status 1 or 0</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function CompetencyActDeact(ByVal competencyId As String, ByVal competencyStatus As String) As String
        Dim status As String

        Try
            status = AdminAccess.CompetencyActDeact(competencyId, competencyStatus)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
        Dim status As String

        Try
            status = AdminAccess.OpenPMR(evalYear, appYear, reviewDateFrom, reviewDateTo, dueDate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function closes a review period
    ''' </summary>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function ClosePMR() As String
        Dim status As String

        Try
            status = AdminAccess.ClosePMR()
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function updates HR Emails
    ''' </summary>
    ''' <param name="hr1email">HR Email for DIRECTOR(Miss Julie)</param>
    ''' <param name="hr2email">HR Email for Supervisor(Ma'am Angel)</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateHREmail(ByVal hr1email As String, hr2email As String) As String
        Dim status As String

        Try
            status = AdminAccess.UpdateHREmail(hr1email, hr2email)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function updates the edit flag of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="isEditable">1 if to active 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateEditFlagPerEmp(ByVal empId As String, ByVal isEditable As String) As String
        Dim status As String

        Try
            status = AdminAccess.UpdateEditFlagPerEmp(empId, isEditable)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function updates the edit flag of a particular division
    ''' </summary>
    ''' <param name="division">Division</param>
    ''' <param name="isEditable">1 if to active 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateEditFlagPerDivision(ByVal division As String, ByVal isEditable As String) As String
        Dim status As String

        Try
            status = AdminAccess.UpdateEditFlagPerDivision(division, isEditable)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
        Dim status As String

        Try
            status = AdminAccess.ChangePasswordNoAD(sid, oldPassword, newPassword)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function logs a certain action to activity logs
    ''' </summary>
    ''' <param name="action">Action</param>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="loginName">Login name</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function AddTrail(ByVal action As String, ByVal empId As String, ByVal loginName As String) As String
        Dim status As String
        Dim username As String = AdminModule.GetWindowsUsername

        Try
            status = AdminAccess.AddTrail(username, action, empId, loginName)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function initializes employee goals for newly added employees 1 IDP and 1 Goal
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function InitEmpGoal(ByVal empId As String, ByVal evalYear As String) As String
        Dim status As String

        Try
            status = AdminAccess.InitEmpGoal(empId, evalYear)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function initializes headers for employees of the previous year 
    ''' to a new evaluation year
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function InitNewYearHeader(ByVal evalYear As String) As String
        Dim status As String

        Try
            status = AdminAccess.InitNewYearHeader(evalYear)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function deletes the record of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteEmployee(ByVal empId As String) As String
        Dim status As String

        Try
            status = AdminAccess.DeleteEmployee(empId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function checks if the user has competencies already saved for year-end review
    ''' if not other function initializes the default competencies
    ''' </summary>
    ''' <param name="empId"></param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function IfCompetencyExist(ByVal empId As String) As String
        Dim status As String

        Try
            status = AdminAccess.IfCompetencyExist(empId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
        Dim status As String

        Try
            status = AdminAccess.UpdateEmployeeAccess(SID, userName, firstName, lastName, userGroup, empId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
        Dim status As String

        Try
            status = AdminAccess.SaveToGoalsAccount(SID, username, firstName, lastName, userGroup, createdBy, empId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
        Dim status As String

        Try
            status = AdminAccess.SaveToGoalsAccountNoAD(sid, username, empId, firstName, lastName, userGroup, password, createdBy)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function updates PMR Status
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="pmsStatus">PMR Status</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdatePMRStatus(ByVal empId As String, ByVal pmsStatus As String) As String
        Dim lastUpdate As String = AdminModule.GetWindowsUsername()
        Dim status As String
        Try
            status = AdminAccess.UpdatePMRStatus(empId, pmsStatus, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    Public Function UpdatePMRStatusWithNotif(ByVal empId As String, ByVal eEmpId As String, ByVal eAd As String, eAdL1 As String, eAdL2 As String, pmsStatus As String) As String
        Dim lastUpdate As String = AdminModule.GetWindowsUsername()
        Dim status As String
        Try
            status = AdminAccess.UpdatePMRStatusWithNotif(empId, eEmpId, eAd, eAdL1, eAdL2, pmsStatus, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This functions checks the credentials of non-ad users
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="username">Username</param>
    ''' <param name="password">Password</param>
    ''' <returns>1 if successful if not</returns>
    Public Function CheckCredentialsNoAD(ByVal username As String, password As String) As String
        Dim status As String
        Try
            status = AdminAccess.CheckCredentialsNoAD(username, password)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function adds a competency
    ''' </summary>
    ''' <param name="competencyType">Competency type</param>
    ''' <param name="competencyName">Competency name</param>
    ''' <param name="competencyDesc">Description of the competency</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function AddCompetency(ByVal competencyType As String, ByVal competencyName As String, ByVal competencyDesc As String) As String
        Dim status As String
        Try
            status = AdminAccess.AddCompetency(competencyType, competencyName, competencyDesc)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
        Dim status As String

        Try
            status = AdminAccess.SaveModule(username, moduleId, filePath, moduleName, moduleDescription, isPublic)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function saves a user group
    ''' </summary>
    ''' <param name="userGroupId">User group ID</param>
    ''' <param name="userGroup">User group name</param>
    ''' <param name="userGroupDescription">User group description</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveUserGroup(ByVal userGroupId As String, ByVal userGroup As String, ByVal userGroupDescription As String) As String
        Dim status As String

        Try
            status = AdminAccess.SaveUserGroup(userGroupId, userGroup, userGroupDescription)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function links a module to sa user group
    ''' </summary>
    ''' <param name="userGroupId">User group ID</param>
    ''' <param name="moduleId">Module ID</param>
    Public Function SavePerModule(ByVal userGroupId As String, ByVal moduleId As String) As String
        Dim status As String

        Try
            AdminAccess.SavePerModule(userGroupId, moduleId)
            status = "1"
        Catch ex As Exception
            Return ex.Message
            status = "0"
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function resets approval dates
    ''' when the pmr is returned to ratee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    Public Function ResetApprovalDates(ByVal empId As String) As String
        Dim status As String

        Try
            AdminAccess.ResetApprovalDates(empId)
            status = "1"
        Catch ex As Exception
            Return ex.Message
            status = "0"
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function updates the pmr sent date
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    Public Function UpdatePMRSentDate(ByVal empId As String) As String
        Dim status As String

        Try
            AdminAccess.UpdatePMRSentDate(empId)
            status = "1"
        Catch ex As Exception
            Return ex.Message
            status = "0"
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function updates the approval date of line 1 to a particular ratee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    Public Function UpdateApprovalDateLine1(ByVal empId As String) As String
        Dim status As String

        Try
            AdminAccess.UpdateApprovalDateLine1(empId)
            status = "1"
        Catch ex As Exception
            Return ex.Message
            status = "0"
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function updates the approval date of line 2 to a particular ratee
    ''' </summary>
    ''' <param name="empId"></param>
    Public Function UpdateApprovalDateLine2(ByVal empId As String) As String
        Dim status As String

        Try
            AdminAccess.UpdateApprovalDateLine2(empId)
            status = "1"
        Catch ex As Exception
            Return ex.Message
            status = "0"
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function deletes a user group
    ''' </summary>
    ''' <param name="userTypeId">User group ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteUserType(ByVal userGroupId As String) As String
        Dim status As String

        Try
            status = AdminAccess.DeleteUserType(userGroupId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This functions delete a user
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteUser(ByVal sid As String) As String
        Dim status As String

        Try
            status = AdminAccess.DeleteUser(sid)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function resets the password of a non-ad user
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function ResetPassword(ByVal sid As String) As String
        Dim status As String

        Try
            status = AdminAccess.ResetPassword(sid)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
        Dim status As String
        Try
            status = AdminAccess.UpdateCompetency(competencyId, competencyType, competencyName, competencyDesc)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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

        Dim status As String
        Try
            status = AdminAccess.AddEmployee(SID, evalYear, empId, lastName, firstName, hireDate, jobLevel, position, department, division, selfEmail, adAccount, idLineManager1, idLineManager2, nameLineManager1, nameLineManager2, emailLineManager1, emailLineManager2, BUGroup)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status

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
        Dim status As String
        Try
            status = AdminAccess.UpdateEmployeeDetails(empId, lastName, firstName, hireDate, jobLevel, position, department, division, selfEmail, adAccount, idLineManager1, idLineManager2, nameLineManager1, nameLineManager2, emailLineManager1, emailLineManager2, username, BUGroup, session)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function checks if the employee exist.
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if exist and 0 if not</returns>
    Public Function CheckEmployee(ByVal empId As String) As String
        Dim status As String
        Try
            status = AdminAccess.CheckEmployee(empId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function sends an email using smtp server
    ''' </summary>
    ''' <param name="tomail">Receiver email address</param>
    ''' <param name="body">Email body</param>
    ''' <param name="subject">Email Subject</param>
    ''' <param name="ccmail">Email CC</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function msgSend(ByVal tomail As String, ByVal body As String, ByVal subject As String, ByVal ccmail() As String) As String
        'Dim smtphost As String = ""
        'Dim frommail As String = ""
        'Dim fromDisplay As String = ""
        Dim success As Integer
        'For Each row As DataRow In dbUtil.executeQuery("Select [value] from dbo.tbl_pmr_m_smtp where skey='SMTP_SENDER'").Rows
        '    frommail = CType(row(0), String)
        'Next
        Dim ccmailString As String = String.Join(", ", ccmail)
        Try
            Dim param1 As New SqlClient.SqlParameter("@tomail", tomail),
                param2 As New SqlClient.SqlParameter("@subject", subject),
                param3 As New SqlClient.SqlParameter("@body", body),
                param4 As New SqlClient.SqlParameter("@ccmail", ccmailString)
            Dim parameters() As SqlClient.SqlParameter = {param1, param2, param3, param4}
            dbUtil.executeDML("EXEC [sp_PMRSMTP] @tomail,@subject,@body,@ccmail", parameters)
            success = 1
        Catch ex As Exception
            success = 0
            Throw ex
        End Try
        'Try
        '    For Each row As DataRow In dbUtil.executeQuery("select value from tbl_pmr_m_s
        '    Nextmtp where skey='SMTP_SENDER_DN'").Rows
        '        fromDisplay = CType(row(0), String)

        '    For Each row As DataRow In dbUtil.executeQuery("select value from tbl_pmr_m_smtp where skey='SMTP_HOST'").Rows
        '        smtphost = CType(row(0), String)
        '    Next
        '    Using mm As New MailMessage(frommail, tomail)
        '        For i As Integer = 0 To ccmail.Length - 1
        '            mm.CC.Add(ccmail(i))
        '        Next
        '        mm.Subject = subject
        '        mm.Body = body

        '        mm.IsBodyHtml = True
        '        'Dim smtp As New SmtpClient(smtphost)
        '        'smtp.Send(mm)

        '        Dim smtp As New SmtpClient(smtphost)

        '        smtp.EnableSsl = True

        '        System.Net.ServicePointManager.ServerCertificateValidationCallback =
        '                Function(se As Object,
        '                cert As System.Security.Cryptography.X509Certificates.X509Certificate,
        '                chain As System.Security.Cryptography.X509Certificates.X509Chain,
        '                sslerror As System.Net.Security.SslPolicyErrors) True

        '        smtp.Send(mm)
        '    End Using

        '    success = 1
        'Catch ex As Exception
        '    success = 0
        '    Throw
        'End Try

        Return CType(success, String)
    End Function

    ''' <summary>
    ''' This function converts a list into datatable
    ''' </summary>
    ''' <typeparam name="T"></typeparam>
    ''' <param name="list"></param>
    ''' <returns></returns>
    Public Function ConvertToDataTable(Of T)(ByVal list As IList(Of T)) As DataTable
        Dim table As New DataTable()
        Dim fields() As FieldInfo = GetType(T).GetFields()
        For Each field As FieldInfo In fields
            table.Columns.Add(field.Name, field.FieldType)
        Next
        For Each item As T In list
            Dim row As DataRow = table.NewRow()
            For Each field As FieldInfo In fields
                row(field.Name) = field.GetValue(item)
            Next
            table.Rows.Add(row)
        Next
        Return table
    End Function

End Module