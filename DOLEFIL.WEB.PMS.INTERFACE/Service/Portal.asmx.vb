Imports System.ComponentModel
Imports System.Data.SqlClient
Imports System.IO
Imports System.Security
Imports System.Security.Cryptography
Imports System.Text.Encoding
Imports System.Web.Services
Imports ActiveDirectoryUtils
Imports Base64Url
Imports DOLEFIL.WEB.PMS.CORE
Imports iTextSharp
Imports iTextSharp.text
Imports iTextSharp.text.html.simpleparser
Imports iTextSharp.text.pdf
Imports iTextSharp.tool.xml
Imports Newtonsoft.Json
Imports Org.BouncyCastle.Ocsp

<System.Web.Script.Services.ScriptService()>
<System.Web.Services.WebService(Namespace:="http://tempuri.org/")>
<System.Web.Services.WebServiceBinding(ConformsTo:=WsiProfiles.BasicProfile1_1)>
<ToolboxItem(False)>
Public Class User
    Inherits System.Web.Services.WebService

    ' Note: This is the Web Service for functions
    ' Use F12 to trace codes
    ' Terms to remember PMS/PMR is same
    ' By: Chikoy
    ' Happy debugging :) labyu
    ' 06/08/2018

    ''' <summary>
    ''' Structure for results
    ''' </summary>
    Public Structure Result
        Dim username As String
        Dim password As String
    End Structure

    ''' <summary>
    ''' This function clears modules from a user group
    ''' </summary>
    ''' <param name="userGroupId">Id of the user group</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function ClearUserGroupModules(ByVal userGroupId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.ClearUserGroupModules(userGroupId)
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function deletes a competency
    ''' </summary>
    ''' <param name="competencyId">id of the comptency</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function DeleteCompetency(ByVal competencyId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.DeleteCompetency(competencyId)
        res = JsonConvert.SerializeObject(result)

        Return res
    End Function

    ''' <summary>
    ''' This function deletes a module
    ''' </summary>
    ''' <param name="moduleId">Id of the module</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function DeleteModule(ByVal moduleId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.DeleteModule(moduleId)
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of line managers
    ''' </summary>
    ''' <returns>List of line managers</returns>
    <WebMethod()>
    Public Function GetLineManagers() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetLineManagers()
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of divisions
    ''' </summary>
    ''' <returns>List of divisions</returns>
    <WebMethod>
    Public Function GetDivisions() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetDivisions()
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This functions gets the list of competencies
    ''' </summary>
    ''' <returns>List of competencies</returns>
    <WebMethod()>
    Public Function GetAllCompetencies() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetAllCompetencies()
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of user groups
    ''' </summary>
    ''' <returns>List of user groups</returns>
    <WebMethod()>
    Public Function GetAllUserGroups() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetAllUserGroup()
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of modules
    ''' </summary>
    ''' <returns>List of modules</returns>
    <WebMethod()>
    Public Function GetAllModules() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetAllModules()
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of employees that are not added by the HR yet.
    ''' </summary>
    ''' <returns>List of employees that are not added by the HR yet.</returns>
    <WebMethod()>
    Public Function GetEmployeeNoInfo() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetEmployeeNoInfo()
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the activity logs from the specified date
    ''' </summary>
    ''' <param name="fromDate">From date</param>
    ''' <param name="toDate">To date</param>
    ''' <returns>Activity logs from the specified date</returns>
    <WebMethod()>
    Public Function GetActivityLogs(ByVal fromDate As String, ByVal toDate As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetActivityLogs(fromDate, toDate)
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function is for "Employees" Report
    ''' Used by the HR 
    ''' </summary>
    ''' <param name="evalYear">Evaluation year</param>
    ''' <returns>"Employees" Report</returns>
    <WebMethod()>
    Public Function GetEmployeeReport(ByVal evalYear As String) As String
        Dim report As New Structures.Response
        Dim res As String

        report = UserModule.GetEmployeeReport(evalYear)
        res = JsonConvert.SerializeObject(report)
        Return res
    End Function

    ''' <summary>
    ''' This function is for "Goal Details" Report
    ''' Used by the HR
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Goal Details" Report</returns>
    <WebMethod()>
    Public Function GetGoalDetailsReport(ByVal evalYear As String) As String
        Dim report As New Structures.Response
        Dim res As String

        report = UserModule.GetGoalDetailsReport(evalYear)
        res = JsonConvert.SerializeObject(report)
        Return res
    End Function

    ''' <summary>
    ''' This function is for "Mid Year Summary" Report
    ''' Used by the HR
    ''' Also applicable with closing year IDP
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Mid Year Summary" Report</returns>
    <WebMethod()>
    Public Function GetMidYearSummaryReport(ByVal evalYear As String) As String
        Dim report As New Structures.Response
        Dim res As String

        report = UserModule.GetMidYearSummaryReport(evalYear)
        res = JsonConvert.SerializeObject(report)
        Return res
    End Function

    ''' <summary>
    ''' This function is for "Completion Rate" Report
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Completion Rate" Report</returns>
    <WebMethod()>
    Public Function GetPMRCompletionRateReport(ByVal evalYear As String) As String
        Dim report As New Structures.Response
        Dim res As String

        report = UserModule.GetPMRCompletionRateReport(evalYear)
        res = JsonConvert.SerializeObject(report)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of modules of a particular user group
    ''' </summary>
    ''' <param name="userGroupId"></param>
    ''' <returns>List of modules of a particular user group</returns>
    <WebMethod()>
    Public Function GetActiveModules(ByVal userGroupId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetActiveModules(userGroupId)
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This functions gets the line managers of a particular employee
    ''' </summary>
    ''' <param name="empId"></param>
    ''' <returns>Line managers of a particular employee</returns>
    <WebMethod()>
    Public Function GetLineManagersOfEmp(ByVal empID As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetLineManagers(empID)
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the employee list
    ''' </summary>
    ''' <returns>Employee list</returns>
    <WebMethod()>
    Public Function GetEmployees() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetEmployees()

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the records of PMR review period
    ''' </summary>
    ''' <returns>Records of PMR Evaluatio</returns>
    <WebMethod()>
    Public Function GetPMRSeason() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetPMRSeason()

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the review dats of a particular PMR review period
    ''' </summary>
    ''' <param name="evalYear">Evaluation year</param>
    ''' <param name="appYear">AppYear</param>
    ''' <returns>Review dates</returns>
    <WebMethod()>
    Public Function GetReviewDates(ByVal evalYear As String, ByVal appYear As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetReviewDates(evalYear, appYear)
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets all the modules
    ''' </summary>
    ''' <returns>All the modules</returns>
    <WebMethod()>
    Public Function GetModules() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetModules()

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the approval dates for a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>the approval dates for a particular employee</returns>
    <WebMethod()>
    Public Function GetApprovalDates(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetApprovalDates(empId)
        res = JsonConvert.SerializeObject(result)

        Return res
    End Function

    ''' <summary>
    ''' This function gets record of employees with their access
    ''' and other information for use of the admin
    ''' </summary>
    ''' <returns>record of employees with their access
    ''' and other information for use of the admin</returns>
    <WebMethod()>
    Public Function GetEmployeesAccess() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetEmployeesAccess()

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the review information a particular PMR review period
    ''' or recently closed review period
    ''' </summary>
    ''' <returns>Review information</returns>
    <WebMethod()>
    Public Function GetReviewInfo() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetReviewInfo()

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the review url for the review period
    ''' Attached for the email as link for the reviewer.
    ''' </summary>
    ''' <param name="appYear">review period</param>
    ''' <returns>Returns the URL</returns>
    <WebMethod()>
    Public Function GetReviewUrl(ByVal appYear As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetReviewUrl(appYear)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the email address of the HR assigned the PMR
    ''' </summary>
    ''' <returns>Email address of the HR assigned the PMR</returns>
    <WebMethod>
    Public Function GetHRAddress() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetHRAddress()

        res = JsonConvert.SerializeObject(result)
        Return res

    End Function

    ''' <summary>
    ''' This function gets the monitoring email of PMR
    ''' </summary>
    ''' <returns>Monitoring email of PMR</returns>
    <WebMethod()>
    Public Function GetPMRMonitoringAddress() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetPMRMonitoringAddress()
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function checks if the ad acount is valid
    ''' </summary>
    ''' <param name="username">ad username</param>
    ''' <param name="password">ad password</param>
    ''' <returns>SID and true if exist and false if not</returns>
    <WebMethod()>
    Public Function checkAD(ByVal username As String, ByVal password As String) As String

        Dim result As adQuery.ValidateAdResut
        result = UserModule.checkAD(username, password)
        Dim res As String
        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This functions checks the credentials of non-ad users
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="username">Username</param>
    ''' <param name="password">Password</param>
    ''' <returns>1 if successful if not</returns>
    <WebMethod()>
    Public Function CheckCredentialsNoAD(ByVal username As String, password As String) As String
        Dim resp As String
        resp = AdminModule.CheckCredentialsNoAD(username, password)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function gets the windows username
    ''' update: gets ip
    ''' 2nd update: gets remote username
    ''' </summary>
    ''' <returns>IP address of a particular user</returns>
    <WebMethod()>
    Public Function GetWindowsUsername() As String
        Dim userName As String
        userName = AdminModule.GetWindowsUsername

        userName = JsonConvert.SerializeObject(userName)
        Return userName
    End Function

    ''' <summary>
    ''' This function activates or deactivates a competency
    ''' This function is deprecated
    ''' </summary>
    ''' <param name="competencyId">Competency ID</param>
    ''' <param name="competencyStatus">Status 1 or 0</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function CompetencyActDeact(ByVal competencyId As String, ByVal competencyStatus As String) As String
        Dim resp As String

        resp = AdminModule.CompetencyActDeact(competencyId, competencyStatus)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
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
    <WebMethod()>
    Public Function OpenPMR(ByVal evalYear As String, ByVal appYear As String, ByVal reviewDateFrom As String, ByVal reviewDateTo As String, dueDate As String) As String
        Dim resp As String

        resp = AdminModule.OpenPMR(evalYear, appYear, reviewDateFrom, reviewDateTo, dueDate)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function closes a review period
    ''' </summary>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function ClosePMR() As String
        Dim resp As String

        resp = AdminModule.ClosePMR()
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function updates HR Emails
    ''' </summary>
    ''' <param name="hr1email">HR Email for DIRECTOR(Miss Julie)</param>
    ''' <param name="hr2email">HR Email for Supervisor(Ma'am Angel)</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function UpdateHREmail(ByVal hr1email As String, hr2email As String) As String
        Dim resp As String
        resp = AdminModule.UpdateHREmail(hr1email, hr2email)
        resp = JsonConvert.SerializeObject(resp)

        Return resp
    End Function

    ''' <summary>
    ''' This function updates the edit flag of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="isEditable">1 if to active 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function UpdateEditFlagPerEmp(ByVal empId As String, ByVal isEditable As String) As String
        Dim resp As String
        resp = AdminModule.UpdateEditFlagPerEmp(empId, isEditable)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function updates the edit flag of a particular division
    ''' </summary>
    ''' <param name="division">Division</param>
    ''' <param name="isEditable">1 if to active 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function UpdateEditFlagPerDivision(ByVal division As String, ByVal isEditable As String) As String
        Dim resp As String
        resp = AdminModule.UpdateEditFlagPerDivision(division, isEditable)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function changes the password for non-ad users
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <param name="oldPassword">Old password</param>
    ''' <param name="newPassword">New password</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function ChangePasswordNoAD(ByVal sid As String, ByVal oldPassword As String, ByVal newPassword As String) As String
        Dim resp As String
        resp = AdminModule.ChangePasswordNoAD(sid, oldPassword, newPassword)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function logs a certain action to activity logs
    ''' </summary>
    ''' <param name="action">Action</param>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="loginName">Login name</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function AddTrail(ByVal action As String, ByVal empId As String, ByVal loginName As String) As String
        Dim resp As String
        resp = AdminModule.AddTrail(action, empId, loginName)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function initializes employee goals for newly added employees 1 IDP and 1 Goal
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function InitEmpGoal(ByVal empId As String, ByVal evalYear As String) As String
        Dim resp As String
        resp = AdminModule.InitEmpGoal(empId, evalYear)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function initializes headers for employees of the previous year 
    ''' to a new evaluation year
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function InitNewYearHeader(ByVal evalYear As String) As String
        Dim resp As String
        resp = AdminModule.InitNewYearHeader(evalYear)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function deletes the record of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function DeleteEmployee(ByVal empId As String) As String
        Dim resp As String
        resp = AdminModule.DeleteEmployee(empId)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function updates PMR Status
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="pmsStatus">PMR Status</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function UpdatePMRStatus(ByVal empId As String, ByVal pmsStatus As String) As String
        Dim resp As String
        resp = AdminModule.UpdatePMRStatus(empId, pmsStatus)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function


    <WebMethod()>
    Public Function UpdatePMRStatusWithNotif(ByVal empId As String, ByVal eEmpId As String, ByVal eAd As String, eAdL1 As String, eAdL2 As String, pmsStatus As String) As String
        Dim resp As String
        resp = AdminModule.UpdatePMRStatusWithNotif(empId, eEmpId, eAd, eAdL1, eAdL2, pmsStatus)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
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
    <WebMethod()>
    Public Function UpdateEmployeeDetails(ByVal empId As String, ByVal lastName As String, ByVal firstName As String, ByVal hireDate As String, ByVal jobLevel As String, ByVal position As String, ByVal department As String,
                                          ByVal division As String, ByVal selfEmail As String, ByVal adAccount As String, ByVal idLineManager1 As String, ByVal idLineManager2 As String, ByVal nameLineManager1 As String, ByVal nameLineManager2 As String, ByVal emailLineManager1 As String, ByVal emailLineManager2 As String, ByVal username As String, ByVal BUGroup As String, session As String) As String

        Dim resp As String
        resp = AdminModule.UpdateEmployeeDetails(empId, lastName, firstName, hireDate, jobLevel, position, department, division, selfEmail, adAccount, idLineManager1, idLineManager2, nameLineManager1, nameLineManager2, emailLineManager1, emailLineManager2, username, BUGroup, session)

        resp = JsonConvert.SerializeObject(resp)
        Return resp

    End Function

    ''' <summary>
    ''' This function adds a competency
    ''' </summary>
    ''' <param name="competencyType">Competency type</param>
    ''' <param name="competencyName">Competency name</param>
    ''' <param name="competencyDesc">Description of the competency</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function AddCompetency(ByVal competencyType As String, ByVal competencyName As String, ByVal competencyDesc As String) As String
        Dim resp As String
        resp = AdminModule.AddCompetency(competencyType, competencyName, competencyDesc)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function saves a module
    ''' </summary>
    ''' <param name="username">Username</param>
    ''' <param name="filePath">FilePath</param>
    ''' <param name="moduleName">Module name</param>
    ''' <param name="moduleDescription">Module description</param>
    ''' <param name="isPublic">1 if public 0 if not</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveModule(ByVal username As String, ByVal filePath As String, ByVal moduleName As String, ByVal moduleDescription As String, ByVal isPublic As String) As String
        Dim resp As String
        Dim moduleId As String

        moduleId = Security.MD5_Hash(moduleName.ToLower)
        resp = AdminModule.SaveModule(username, moduleId, filePath, moduleName, moduleDescription, isPublic)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function checks if the user has an access 
    ''' to a particular module
    ''' </summary>
    ''' <param name="moduleName">Module name</param>
    ''' <param name="sid">SID</param>
    ''' <returns></returns>
    <WebMethod()>
    Public Function CheckAccessModules(ByVal moduleName As String, ByVal sid As String) As String
        Dim privateModules As Structures.Response
        Dim publicModules As Structures.Response
        Dim currentModule As String
        Dim IsGranted As Integer

        currentModule = Security.MD5_Hash(moduleName.ToLower)

        publicModules = AdminModule.GetPublicModules()
        privateModules = AdminModule.GetPrivateModules(sid)



        For Each pub In publicModules.data.Rows
            If pub("id") = currentModule Then
                IsGranted += 1
            End If
        Next


        For Each priv In privateModules.data.Rows
            If priv("Column1") = currentModule Then
                IsGranted += 1
            End If
        Next

        Return CType(IsGranted, String)
    End Function

    ''' <summary>
    ''' This function saves a user group
    ''' </summary>
    ''' <param name="userGroupId">User group ID</param>
    ''' <param name="userGroup">User group name</param>
    ''' <param name="userGroupDescription">User group description</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveUserGroup(ByVal userGroupId As String, ByVal userGroup As String, ByVal userGroupDescription As String) As String
        Dim resp As String
        resp = AdminModule.SaveUserGroup(userGroupId, userGroup, userGroupDescription)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function links a module to sa user group
    ''' </summary>
    ''' <param name="userGroupId">User group ID</param>
    ''' <param name="moduleId">Module ID</param>
    <WebMethod()>
    Public Function SavePerModule(ByVal userGroupId As String, ByVal moduleId As String) As String
        Dim resp As String
        resp = AdminModule.SavePerModule(userGroupId, moduleId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function resets approval dates
    ''' when the pmr is returned to ratee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    <WebMethod()>
    Public Function ResetApprovalDates(ByVal empId As String) As String
        Dim resp As String

        resp = AdminModule.ResetApprovalDates(empId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function updates the pmr sent date
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    <WebMethod()>
    Public Function UpdatePMRSentDate(ByVal empId As String) As String
        Dim resp As String

        resp = AdminModule.UpdatePMRSentDate(empId)
        Return resp
    End Function

    ''' <summary>
    ''' This function updates the approval date of line 1 to a particular ratee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    <WebMethod()>
    Public Function UpdateApprovalDateLine1(ByVal empId As String) As String
        Dim resp As String

        resp = AdminModule.UpdateApprovalDateLine1(empId)
        resp = JsonConvert.SerializeObject(resp)
        Return resp

    End Function

    ''' <summary>
    ''' This function updates the approval date of line 2 to a particular ratee
    ''' </summary>
    ''' <param name="empId"></param>
    <WebMethod()>
    Public Function UpdateApprovalDateLine2(ByVal empId As String) As String
        Dim resp As String

        resp = AdminModule.UpdateApprovalDateLine2(empId)
        resp = JsonConvert.SerializeObject(resp)

        Return resp
    End Function

    ''' <summary>
    ''' This function deletes a user group
    ''' </summary>
    ''' <param name="userGroupId">User group ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function DeleteUserType(ByVal userGroupId As String) As String
        Dim resp As String
        resp = AdminModule.DeleteUserType(userGroupId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This functions delete a user
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function DeleteUser(ByVal sid As String) As String
        Dim resp As String
        resp = AdminModule.DeleteUser(sid)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function resets the password of a non-ad user
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' </summary>
    ''' <param name="sid">SID</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function ResetPassword(ByVal sid As String) As String
        Dim resp As String
        resp = AdminModule.ResetPassword(sid)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function updates competency details
    ''' </summary>
    ''' <param name="competencyId">Competency ID</param>
    ''' <param name="competencyType">Competency Type</param>
    ''' <param name="competencyName">Competency Name</param>
    ''' <param name="competencyDesc">Competency Description</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function UpdateCompetency(ByVal competencyId As String, ByVal competencyType As String, ByVal competencyName As String, ByVal competencyDesc As String) As String
        Dim resp As String
        resp = AdminModule.UpdateCompetency(competencyId, competencyType, competencyName, competencyDesc)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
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
    <WebMethod()>
    Public Function AddEmployee(ByVal SID As String, ByVal evalYear As String, ByVal empId As String, ByVal lastName As String, ByVal firstName As String, ByVal hireDate As String, ByVal jobLevel As String, ByVal position As String, ByVal department As String, ByVal division As String, ByVal selfEmail As String, ByVal adAccount As String, ByVal idLineManager1 As String, ByVal idLineManager2 As String, ByVal nameLineManager1 As String, ByVal nameLineManager2 As String, ByVal emailLineManager1 As String, ByVal emailLineManager2 As String, ByVal BUGroup As String) As String

        Dim resp As String
        resp = AdminModule.AddEmployee(SID, evalYear, empId, lastName, firstName, hireDate, jobLevel, position, department, division, selfEmail, adAccount, idLineManager1, idLineManager2, nameLineManager1, nameLineManager2, emailLineManager1, emailLineManager2, BUGroup)

        resp = JsonConvert.SerializeObject(resp)
        Return resp

    End Function

    ''' <summary>
    ''' This function checks if the employee exist.
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if exist and 0 if not</returns>
    <WebMethod()>
    Public Function CheckEmployee(ByVal empId As String) As String
        Dim resp As String
        resp = AdminModule.CheckEmployee(empId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This functions checks if the account exist
    ''' then returns the information of that particular employee
    ''' </summary>
    ''' <param name="adAccount">AD Account</param>
    ''' <returns>Information of a particular employee</returns>
    <WebMethod()>
    Public Function CheckAccount(ByVal adAccount As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.CheckAccount(adAccount)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets all the public modules
    ''' </summary>
    ''' <returns>Public modules</returns>
    <WebMethod()>
    Public Function GetPublicModules() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetPublicModules()

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets all the private modules linked to a particular employee
    ''' </summary>
    ''' <param name="SID">SID</param>
    ''' <returns>private modules linked to a particular employee</returns>
    <WebMethod()>
    Public Function GetPrivateModules(ByVal SID As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetPrivateModules(SID)

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets if the editflag is 1 or 0
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>gets if the editflag is 1 or 0</returns>
    <WebMethod()>
    Public Function CheckEditFlagPerEmp(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.CheckEditFlagPerEmp(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function checks if the non-ad user is using the default password.
    ''' This function is deprecated non-ad users use an excel alternative.
    ''' Please do not use. Labyu
    ''' </summary>
    ''' <param name="empId"></param>
    ''' <returns></returns>
    <WebMethod()>
    Public Function CheckIsDefaultPassword(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.CheckIsDefaultPassword(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the AD of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>AD of a particular employee</returns>
    <WebMethod()>
    Public Function GetAd(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.GetAd(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function checks the PMR status of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>PMR status of a particular employee</returns>
    <WebMethod()>
    Public Function CheckPMRHeaderStatus(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.CheckPMRHeaderStatus(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the evaluation year and appyear that is opened
    ''' </summary>
    ''' <returns>evaluation year and appyear that is opened</returns>
    <WebMethod()>
    Public Function CheckPMSStatus() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.CheckPMSStatus()

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the evaluation year and appyear that is recently closed
    ''' </summary>
    ''' <returns>evaluation year and appyear that is recently closed</returns>
    <WebMethod()>
    Public Function CheckIsPMRRecentlyClosed() As String
        Dim result As New Structures.Response
        Dim res As String

        result = AdminModule.CheckIsPMRRecentlyClosed()

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of goals of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of goals of a particular employee</returns>
    <WebMethod()>
    Public Function GetGoals(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetGoals(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of goals of a particular employee 
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of goals of a particular employee </returns>
    <WebMethod()>
    Public Function GetGoalsPMRClosed(ByVal evalYear As String, ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetGoalsPMRClosed(evalYear, empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of IDP of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of IDP of a particular employee</returns>
    <WebMethod()>
    Public Function GetIDP(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetIDP(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of IDP of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>list of IDP of a particular employee</returns>
    <WebMethod()>
    Public Function GetIDPPMRClosed(ByVal evalYear As String, ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetIDPPMRClosed(evalYear, empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the pmr comments of an employee's PMR
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>pmr comments of an employee's PMR</returns>
    <WebMethod>
    Public Function GetComments(ByVal empId As String, ByVal evalYear As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetComments(empId, evalYear)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of core values to initialize the 
    ''' core values of an employee if he/she haven't saved any
    ''' </summary>
    ''' <returns>List of core values</returns>
    <WebMethod()>
    Public Function GetCoreValues() As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetCoreValues()

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of core values of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of core values of a particular employee</returns>
    <WebMethod()>
    Public Function GetEmpCoreValues(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetEmpCoreValues(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of core values of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation Year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of core values of a particular employee</returns>
    <WebMethod()>
    Public Function GetEmpCoreValuesPMRClosed(ByVal evalYear As String, ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetEmpCoreValuesPMRClosed(evalYear, empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of leadership of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of leadership values of a particular employee</returns>
    <WebMethod()>
    Public Function GetEmpLeadership(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetEmpLeadership(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function gets the list of leadership values to initialize the 
    ''' leadership values of an employee if he/she haven't saved any
    ''' </summary>
    ''' <returns>List of leadership values</returns>
    <WebMethod()>
    Public Function GetLeadership() As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetLeadership()

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function checks if the user has competencies already saved for year-end review
    ''' if not other function initializes the default competencies
    ''' </summary>
    ''' <param name="empId"></param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function IfCompetencyExist(ByVal empId As String) As String
        Dim resp As String
        resp = AdminModule.IfCompetencyExist(empId)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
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
    <WebMethod()>
    Public Function UpdateEmployeeAccess(ByVal SID As String, ByVal userName As String, ByVal firstName As String, ByVal lastName As String, ByVal userGroup As String, ByVal empId As String) As String
        Dim resp As String
        resp = AdminModule.UpdateEmployeeAccess(SID, userName, firstName, lastName, userGroup, empId)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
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
    <WebMethod()>
    Public Function SaveUserAccount(ByVal SID As String, ByVal username As String, ByVal firstName As String, ByVal lastName As String, ByVal userGroup As String, ByVal createdBy As String, ByVal empId As String) As String
        Dim resp As String
        resp = AdminModule.SaveToGoalsAccount(SID, username, firstName, lastName, userGroup, createdBy, empId)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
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
    <WebMethod()>
    Public Function SaveUserAccountNoAD(ByVal sid As String, ByVal username As String, ByVal empId As String, ByVal firstName As String, ByVal lastName As String, ByVal userGroup As String, ByVal password As String, ByVal createdBy As String) As String
        Dim resp As String
        resp = AdminModule.SaveToGoalsAccountNoAD(sid, username, empId, firstName, lastName, userGroup, password, createdBy)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function gets the list of subordinates of an approver
    ''' This function is not used but can be used for 
    ''' further enhancement
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of subordinates of an approver</returns>
    <WebMethod()>
    Public Function GetSubordinates(ByVal empId As String) As String
        Dim result As New Structures.Response
        Dim res As String

        result = UserModule.GetSubordinates(empId)

        Dim serializer As New JsonSerializer

        res = JsonConvert.SerializeObject(result)
        Return res
    End Function

    ''' <summary>
    ''' This function saves a competency
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="lineNumber">Line number</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="goalType">Goal type</param>
    ''' <param name="competencyName">Competency name</param>
    ''' <param name="competencyDesc">Comptency description</param>
    ''' <param name="actualCriticalIncident">Actual critical incident</param>
    ''' <param name="selfReview">Self review</param>
    ''' <param name="finalScore">Final score</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SendJSON(ByVal str As String) As String

        Dim resp As String
        resp = UserModule.WriteJSON(str)

        resp = JsonConvert.SerializeObject(resp)
        Return resp

    End Function

    <WebMethod()>
    Public Function SaveCompetencies(ByVal empId As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal competencyName As String, ByVal competencyDesc As String, ByVal actualCriticalIncident As String, ByVal selfReview As Decimal, ByVal finalScore As Decimal) As String

        Dim resp As String
        resp = UserModule.SaveCompetencies(empId, lineNumber, jobLevel, goalType, competencyName, competencyDesc, actualCriticalIncident, selfReview, finalScore)

        resp = JsonConvert.SerializeObject(resp)
        Return resp

    End Function
    ''' <summary>
    ''' This functions deletes a goal/idp
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="lineNumber">Line Number</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function DeleteGoalIdp(ByVal empId As String, ByVal lineNumber As String) As String
        Dim resp As String

        resp = UserModule.DeleteGoalIdp(empId, lineNumber)
        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function saves a goal for Year - end
    ''' </summary>
    ''' <param name="empID">Employee ID</param>
    ''' <param name="lineNumber">Line number</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="goalType">Goal type</param>
    ''' <param name="goalDesc">Goal description</param>
    ''' <param name="goalMeasure">Goal measure</param>
    ''' <param name="goalResult">Goal result</param>
    ''' <param name="compDate">Completion Date</param>
    ''' <param name="goalWeight">Goal weight</param>
    ''' <param name="selfRate">Self rate</param>
    ''' <param name="mgrRate">Manager rate</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveGoals(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalWeight As Decimal, ByVal selfRate As Decimal, mgrRate As Decimal) As String
        Dim resp As String
        resp = UserModule.SaveGoals(empID, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, goalResult, compDate, goalWeight, selfRate, mgrRate)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function saves a goal for Mid - year
    ''' </summary>
    ''' <param name="empID">Employee ID</param>
    ''' <param name="lineNumber">Line number</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="goalType">Goal type</param>
    ''' <param name="goalDesc">Goal Description</param>
    ''' <param name="goalMeasure">Goal measure</param>
    ''' <param name="goalResult">Goal Result</param>
    ''' <param name="compDate">Completion Date</param>
    ''' <param name="goalWeight">Goal Weight</param>
    ''' <param name="goalStatus">Goal Status</param>
    ''' <param name="goalRemarks">Goal Remarks</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveGoalsMY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalWeight As Decimal, ByVal goalStatus As String, ByVal goalRemarks As String) As String
        Dim resp As String
        resp = UserModule.SaveGoalsMY(empID, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, goalResult, compDate, goalWeight, goalStatus, goalRemarks)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function saves a goal for new year
    ''' </summary>
    ''' <param name="empID">Employee ID</param>
    ''' <param name="lineNumber">Line number</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="goalType">Goal type</param>
    ''' <param name="goalDesc">Goal description</param>
    ''' <param name="goalMeasure">Goal measure</param>
    ''' <param name="compDate">Completion </param>
    ''' <param name="goalWeight">Goal weight</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveGoalsNY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal compDate As String, ByVal goalWeight As String) As String

        Dim resp As String
        resp = UserModule.SaveGoalsNY(empID, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, compDate, goalWeight)

        resp = JsonConvert.SerializeObject(resp)
        Return resp

    End Function


    <WebMethod()>
    Public Function SaveGoalsJSON(ByVal JsonStr As String) As String
        Dim resp As String
        resp = UserModule.SaveGoalsJSON(JsonStr)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    '-----------------------------------------------------------------------------------------------------------------
    'Function saveIDP deprecated, please disregard this, this is mainly used for year end to retain status and remarks
    'Since there is a change to add status and remarks to IDP during year end. This function is deprecated
    'Instead the system uses the saveidpmy for saving idp during year end ;)
    '-Chikoy
    '-2/28/18
    '-----------------------------------------------------------------------------------------------------------------
    '<WebMethod()>
    'Public Function SaveIDP(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, idpStatus As String, idpRemarks As String) As String
    '    Dim resp As String
    '    resp = UserModule.SaveIDP(empID, lineNumber, jobLevel, goalDesc, goalMeasure, goalResult, compDate, idpStatus, idpRemarks)

    '    resp = JsonConvert.SerializeObject(resp)
    '    Return resp
    'End Function


    ''' <summary>
    ''' This function saves idp for mid-year
    ''' </summary>
    ''' <param name="empID">Employee ID</param>
    ''' <param name="lineNumber">Line number</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="goalDesc">Goal description</param>
    ''' <param name="goalMeasure">Goal measure</param>
    ''' <param name="goalResult">Goal result</param>
    ''' <param name="compDate">Completion date</param>
    ''' <param name="goalStatus">Goal status</param>
    ''' <param name="goalRemarks">Goal remarks</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveIDPMY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalStatus As String, ByVal goalRemarks As String) As String
        Dim resp As String
        resp = UserModule.SaveIDPMY(empID, lineNumber, jobLevel, goalDesc, goalMeasure, goalResult, compDate, goalStatus, goalRemarks)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function saves idp for new year
    ''' </summary>
    ''' <param name="empID">Employee ID</param>
    ''' <param name="lineNumber">Line number</param>
    ''' <param name="jobLevel">Job level</param>
    ''' <param name="goalDesc">Goal description</param>
    ''' <param name="goalMeasure">Goal measure</param>
    ''' <param name="goalResult">Goal result</param>
    ''' <param name="compDate">Completion date</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveIDPNY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String) As String
        Dim resp As String
        resp = UserModule.SaveIDPNY(empID, lineNumber, jobLevel, goalDesc, goalMeasure, goalResult, compDate)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This funtion updates header scores, pmr comments, pmr rates and goal 
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="sec1Rate">Section 1 rate</param>
    ''' <param name="sec1CorpWeight">Corporate total goal weight</param>
    ''' <param name="sec1DeptWeight">Division/Department total goal weight</param>
    ''' <param name="sec1IndWeight">Individual total goal weight</param>
    ''' <param name="sec2Rate">Section 2 rate</param>
    ''' <param name="sec3Rate">Section 3 rate</param>
    ''' <param name="pmrRate">PMR rate</param>
    ''' <param name="pmrRateText">PMR rate in text equivalent</param>
    ''' <param name="PMRCommentsEMP">PMR Comments by employee</param>
    ''' <param name="PMRCommentsMGR">PMR Comments by </param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function UpdateHeaderScores(ByVal empId As String, ByVal sec1Rate As Decimal, ByVal sec1CorpWeight As Decimal, ByVal sec1DivWeight As Decimal, ByVal sec1DeptWeight As Decimal, ByVal sec1IndWeight As Decimal, ByVal sec2Rate As Decimal, ByVal sec3Rate As Decimal, ByVal pmrRate As Decimal, ByVal pmrRateText As String, ByVal PMRCommentsEMP As String, PMRCommentsMGR As String) As String
        Dim resp As String
        resp = UserModule.UpdateHeaderScores(empId, sec1Rate, sec1CorpWeight, sec1DivWeight, sec1DeptWeight, sec1IndWeight, sec2Rate, sec3Rate, pmrRate, pmrRateText, PMRCommentsEMP, PMRCommentsMGR)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function logs login time
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveLoginTime(ByVal empId As String) As String
        Dim resp As String
        resp = UserModule.SaveLoginTime(empId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function logs logout time
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function SaveLogoutTime(ByVal empId As String) As String
        Dim resp As String
        resp = UserModule.SaveLogoutTime(empId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function sends an email using smtp server
    ''' </summary>
    ''' <param name="tomail">Receiver email address</param>
    ''' <param name="body">Email body</param>
    ''' <param name="subject">Email Subject</param>
    ''' <param name="ccmail">Email CC</param>
    ''' <returns>1 if successful 0 if not</returns>
    <WebMethod()>
    Public Function msgsend(ByVal tomail As String, ByVal body As String, ByVal subject As String, ByVal ccmail() As String) As String
        Dim resp As String
        resp = AdminModule.msgSend(tomail, body, subject, ccmail)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    ''' <summary>
    ''' This function encrypts the passed string
    ''' based on base64URL Encryption
    ''' </summary>
    ''' <param name="arg">any string</param>
    ''' <returns>Encrypted string</returns>
    <WebMethod()>
    Public Function Encrypt(ByVal arg As String) As String
        Dim encryptedText As String
        encryptedText = Base64.GetBase64(arg)
        Return encryptedText
    End Function

    ''' <summary>
    ''' This function decrypts the passed string
    ''' </summary>
    ''' <param name="arg">any string</param>
    ''' <returns>Decrypted string</returns>
    <WebMethod()>
    Public Function Decrypt(ByVal arg As String) As String
        Dim decryptedText As String
        decryptedText = ""
        decryptedText = Base64.ToString(arg)
        Return decryptedText
    End Function

    ''' <summary>
    ''' This function encrypts based on SHA hash
    ''' </summary>
    ''' <param name="arg">any string</param>
    ''' <returns>Encrypted string to SHA</returns>
    <WebMethod()>
    Public Function SHAHash(ByVal arg As String) As String
        Dim sha As New SHA1CryptoServiceProvider
        Dim hash As Byte() = sha.ComputeHash(UTF8.GetBytes(arg.Trim()))
        Return BitConverter.ToString(hash).Replace("-", "")
    End Function

    ''' <summary>
    ''' This function encrypts based on MD5 hash
    ''' </summary>
    ''' <param name="arg">any string</param>
    ''' <returns>Encrypted string to MD5</returns>
    <WebMethod>
    Public Function MD5Hash(ByVal arg As String) As String
        Dim p1 As String = Security.MD5_Hash(arg)
        Return p1
    End Function

    ''' <summary>
    ''' This function gets the Active Directory
    ''' details of a user
    ''' </summary>
    ''' <param name="userid"></param>
    ''' <returns>Active directory details of a user</returns>
    <WebMethod()>
    Public Function getAdUsers(ByVal userid As String) As String

        Dim AdUsers As New List(Of AD_User)
        Dim ad As New adQuery()
        Dim dict As SortedDictionary(Of String, String()) = ad.GetAD_Users(userid, adQuery.FilterType.UserName)
        Dim users = From res In dict
                    Let userName = res.Value(1)
                    Order By userName
                    Select res.Value
        Dim resp As String

        'Array Value Definition
        'String[0] : SID
        'String[1] : User Name
        'String[2] : User's Full Name
        'String[3] : Account Description
        'String[4] : Password Age
        'String[5] : Password Last Set
        'String[6] : Password Expires (true/false)
        'String[7] : Password Expiration Interval
        'String[8] : Password Expiration Date
        'String[9] : Account Status
        'String[10] : Privileges
        'String[11]: Last Log-on Time
        'String[12]: Account Remarks

        'Me.data.Add(New UserDef(data(0), data(1), data(2), data(3), data(4), data(5), data(6), data(7), data(8), data(9), data(10), data(11), data(12)))

        For Each User As String() In users
            Dim tUserId As String = User(0)
            If Not AdUsers.Exists(Function(x) x.SID = tUserId) Then
                AdUsers.Add(New AD_User(User(0), User(1), User(2), User(9), User(8), User(3)))
            End If
        Next

        resp = JsonConvert.SerializeObject(AdUsers)
        Return resp
    End Function

    ''' <summary>
    ''' This function converts an html to pdf
    ''' </summary>
    ''' <param name="divContents">html code</param>
    ''' <returns></returns>
    <WebMethod()>
    Public Function html2pdf(ByVal divContents As String) As String
        Dim status As String

        Try

            'parser to xhtml
            'Dim sb As New StringBuilder()
            'Dim stringWriter As New StringWriter(sb)
            'Dim xhtmlParse As New HtmlAgilityPack.HtmlDocument()

            'xhtmlParse.LoadHtml(divContents)
            'xhtmlParse.OptionOutputAsXml = True
            'xhtmlParse.OptionCheckSyntax = True
            'xhtmlParse.OptionFixNestedTags = True
            'xhtmlParse.Save(stringWriter)

            Dim sr As New StringReader(divContents.ToString)
            Dim pdfDoc As New Document(PageSize.LEGAL, 10.0F, 10.0F, 10.0F, 20.0F)

            Dim writer As PdfWriter = PdfWriter.GetInstance(pdfDoc, HttpContext.Current.Response.OutputStream)

            pdfDoc.Open()

            XMLWorkerHelper.GetInstance().ParseXHtml(writer, pdfDoc, sr)
            pdfDoc.Close()
            HttpContext.Current.Response.ContentType = "application/pdf"
            HttpContext.Current.Response.AddHeader("content-disposition", "attachment;filename=EPMR.pdf")
            HttpContext.Current.Response.Cache.SetCacheability(HttpCacheability.NoCache)
            HttpContext.Current.Response.Write(pdfDoc)
            status = 1
        Catch ex As Exception
            status = ex.Message
        End Try

        status = JsonConvert.SerializeObject(status)
        Return status
    End Function

    <WebMethod()>
    Public Function GetPMRRecords(ByVal EvalYear As String, ByVal EmpId As String) As String
        Dim Dt As New dbUtil.ReturnDatable
        Dt = dbUtil.executeSQLQuery("EXEC [sp_PMRHistory] '" & EvalYear & "','" & EmpId & "'")
        Return JsonConvert.SerializeObject(Dt)
    End Function

    <WebMethod()>
    Public Function GetTeam(ByVal EvalYear As String, ByVal EmpId As String) As String
        Dim Dt As New dbUtil.ReturnDatable
        Dt = dbUtil.executeQueryJSON("EXEC [sp_UserTeam] '" & EvalYear & "','" & EmpId & "'")
        Return JsonConvert.SerializeObject(Dt)
    End Function

    <WebMethod()>
    Public Function GetCoreLeadership(ByVal EvalYear As String, ByVal EmpId As String) As String
        EmpId = EmpId.Replace("'", "''")
        Dim goals As New Structures.Response
        Dim res As String

        '''goals = sqlutil.executeQuery("SELECT [EvalYear] ,[EmpID] ,[LineNumber], [JobLevel], [AppYear], [GoalType], [GoalDesc], [GoalMeasure], [GoalResult], [CompDate], GoalWeight, [SelfRate], [MgrRate], [Status], [Remarks] FROM vw_GoalsDetails WHERE (EmpID = '" & empId & "') AND (GoalType = 'Corp' OR  GoalType = 'DivDept' OR	GoalType = 'Ind') AND EvalYear = '" & evalYearParam & "' ORDER BY LineNumber")
        goals = sqlutil.executeQuery("EXEC sp_GetCoreLeadership '" & EmpId & "','" & EvalYear & "'")

        res = JsonConvert.SerializeObject(goals)

        Return res
    End Function

    <WebMethod()>
    Public Function GetDistByJobLvl(ByVal jobLvl As String) As String
        Dim distribution As New Structures.Response
        Dim res As String

        distribution = sqlutil.executeQuery("EXEC sp_GetDistByJobLvl '" & jobLvl & "'")

        res = JsonConvert.SerializeObject(distribution)

        Return res
    End Function

    <WebMethod()>
    Public Function UploadGoalsJSON(ByVal JsonStr As String, ByVal GoalType As String, ByVal EmpId As String) As String
        Dim resp As String
        resp = UserModule.UploadGoalsJSON(JsonStr, GoalType, EmpId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    <WebMethod()>
    Public Function LogoutAllEmployees() As String
        Dim resp As String
        resp = UserModule.LogoutAllEmployees()

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

    <WebMethod()>
    Public Function CheckLogoutStatusByEmployee(ByVal EmpId As String) As String
        Dim resp As String
        resp = UserModule.CheckLogoutStatusByEmployee(EmpId)

        resp = JsonConvert.SerializeObject(resp)
        Return resp
    End Function

End Class