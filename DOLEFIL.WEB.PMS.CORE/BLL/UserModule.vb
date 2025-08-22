Option Strict On
Option Explicit On

Imports ActiveDirectoryUtils

Public Module UserModule

    ' Note: This is the Business Logic Layer for User Functions
    ' Use F12 to trace codes
    ' Terms to remember PMS/PMR is same
    ' By: Chikoy
    ' Happy debugging :) labyu
    ' 06/08/2018

    ''' <summary>
    ''' This function checks if the ad acount is valid
    ''' </summary>
    ''' <param name="username">ad username</param>
    ''' <param name="password">ad password</param>
    ''' <returns>SID and true if exist and false if not</returns>
    Public Function checkAD(ByVal username As String, ByVal password As String) As adQuery.ValidateAdResut

        Try
            Dim adm As New adminProcs
            Dim sysUser As New SystemUser
            Dim ad = New adQuery("doleintl.com")

            Dim result As adQuery.ValidateAdResut = ad.CompleteValidateActiveDirectoryLogin(username, password)
            Return result
        Catch ex As Exception
            Dim errMessage As String = ex.ToString
            Throw
        End Try

    End Function

    ''' <summary>
    ''' This function gets the list of goals of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of goals of a particular employee</returns>
    Public Function GetGoals(ByVal empId As String) As Structures.Response
        Dim goals As Structures.Response

        Try
            goals = UserAccess.GetGoals(empId)
            goals.status = "1"
        Catch ex As Exception
            Throw
            goals.status = "0"
        End Try
        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of goals of a particular employee 
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of goals of a particular employee </returns>
    Public Function GetGoalsPMRClosed(ByVal evalYear As String, ByVal empId As String) As Structures.Response
        Dim goals As Structures.Response

        Try
            goals = UserAccess.GetGoalsPMRClosed(evalYear, empId)
            goals.status = "1"
        Catch ex As Exception
            Throw
            goals.status = "0"
        End Try
        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of IDP of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>list of IDP of a particular employee</returns>
    Public Function GetIDPPMRClosed(ByVal evalYear As String, ByVal empId As String) As Structures.Response
        Dim goals As Structures.Response

        Try
            goals = UserAccess.GetIDPPMRClosed(evalYear, empId)
            goals.status = "1"
        Catch ex As Exception
            Throw
            goals.status = "0"
        End Try
        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of core values of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation Year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of core values of a particular employee</returns>
    Public Function GetEmpCoreValuesPMRClosed(ByVal evalYear As String, ByVal empId As String) As Structures.Response
        Dim goals As Structures.Response

        Try
            goals = UserAccess.GetEmpCoreValuesPMRClosed(evalYear, empId)
            goals.status = "1"
        Catch ex As Exception
            Throw
            goals.status = "0"
        End Try
        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of leadership values of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of leadership values of a particular employee</returns>
    Public Function GetEmpLeadershipPMRClosed(ByVal evalYear As String, ByVal empId As String) As Structures.Response
        Dim goals As Structures.Response

        Try
            goals = UserAccess.GetEmpLeadershipPMRClosed(evalYear, empId)
            goals.status = "1"
        Catch ex As Exception
            Throw
            goals.status = "0"
        End Try
        Return goals
    End Function

    ''' <summary>
    ''' This function is for "Employees" Report
    ''' Used by the HR 
    ''' </summary>
    ''' <param name="evalYear">Evaluation year</param>
    ''' <returns>"Employees" Report</returns>
    Public Function GetEmployeeReport(ByVal evalYear As String) As Structures.Response
        Dim report As Structures.Response

        Try
            report = UserAccess.GetEmployeeReport(evalYear)
            report.status = "1"
        Catch ex As Exception
            Throw
            report.status = "0"
        End Try
        Return report
    End Function

    ''' <summary>
    ''' This function is for "Goal Details" Report
    ''' Used by the HR
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Goal Details" Report</returns>
    Public Function GetGoalDetailsReport(ByVal evalYear As String) As Structures.Response
        Dim report As Structures.Response

        Try
            report = UserAccess.GetGoalDetailsReport(evalYear)
            report.status = "1"
        Catch ex As Exception
            Throw
            report.status = "0"
        End Try

        Return report
    End Function

    ''' <summary>
    ''' This function is for "Mid Year Summary" Report
    ''' Used by the HR
    ''' Also applicable with closing year IDP
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Mid Year Summary" Report</returns>
    Public Function GetMidYearSummaryReport(ByVal evalYear As String) As Structures.Response
        Dim report As Structures.Response

        Try
            report = UserAccess.GetMidYearSummaryReport(evalYear)
            report.status = "1"
        Catch ex As Exception
            Throw
            report.status = "0"
        End Try

        Return report
    End Function

    ''' <summary>
    ''' This function is for "Completion Rate" Report
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Completion Rate" Report</returns>
    Public Function GetPMRCompletionRateReport(ByVal evalYear As String) As Structures.Response
        Dim report As Structures.Response

        Try
            report = UserAccess.GetPMRCompletionRateReport(evalYear)
            report.status = "1"
        Catch ex As Exception
            Throw
            report.status = "0"
        End Try

        Return report
    End Function

    ''' <summary>
    ''' This function gets the pmr comments of an employee's PMR
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>pmr comments of an employee's PMR</returns>
    Public Function GetComments(ByVal empId As String, ByVal evalYear As String) As Structures.Response
        Dim goals As Structures.Response

        Try
            goals = UserAccess.GetComments(empId, evalYear)
            goals.status = "1"
        Catch ex As Exception
            Throw
            goals.status = "0"
        End Try

        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of IDP of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of IDP of a particular employee</returns>
    Public Function GetIDP(ByVal empId As String) As Structures.Response
        Dim goals As Structures.Response

        Try
            goals = UserAccess.GetIDP(empId)
            goals.status = "1"
        Catch ex As Exception
            Throw
            goals.status = "0"
        End Try
        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of core values to initialize the 
    ''' core values of an employee if he/she haven't saved any
    ''' </summary>
    ''' <returns>List of core values</returns>
    Public Function GetCoreValues() As Structures.Response
        Dim coreValues As Structures.Response

        Try
            coreValues = UserAccess.GetCoreValues()
            coreValues.status = "1"
        Catch ex As Exception
            Throw
            coreValues.status = "0"
        End Try
        Return coreValues
    End Function

    ''' <summary>
    ''' This function gets the list of core values of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of core values of a particular employee</returns>
    Public Function GetEmpCoreValues(ByVal empId As String) As Structures.Response
        Dim coreValues As Structures.Response

        Try
            coreValues = UserAccess.GetEmpCoreValues(empId)
            coreValues.status = "1"
        Catch ex As Exception
            Throw
            coreValues.status = "0"
        End Try
        Return coreValues
    End Function

    ''' <summary>
    ''' This function gets the list of leadership of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of leadership values of a particular employee</returns>
    Public Function GetEmpLeadership(ByVal empId As String) As Structures.Response
        Dim leadership As Structures.Response

        Try
            leadership = UserAccess.GetEmpLeadership(empId)
            leadership.status = "1"
        Catch ex As Exception
            Throw
            leadership.status = "0"
        End Try
        Return leadership
    End Function

    ''' <summary>
    ''' This function gets the list of leadership values to initialize the 
    ''' leadership values of an employee if he/she haven't saved any
    ''' </summary>
    ''' <returns>List of leadership values</returns>
    Public Function GetLeadership() As Structures.Response
        Dim leadership As Structures.Response

        Try
            leadership = UserAccess.GetLeadership()
            leadership.status = "1"
        Catch ex As Exception
            Throw
            leadership.status = "0"
        End Try
        Return leadership
    End Function

    ''' <summary>
    ''' This function gets the list of subordinates of an approver
    ''' This function is not used but can be used for 
    ''' further enhancement
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of subordinates of an approver</returns>
    Public Function GetSubordinates(ByVal empId As String) As Structures.Response
        Dim subordinates As Structures.Response

        Try
            subordinates = UserAccess.GetSubordinates(empId)
            subordinates.status = "1"
        Catch ex As Exception
            Throw
            subordinates.status = "0"
        End Try
        Return subordinates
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
    ''' 
    Public Function WriteJSON(ByVal str As String) As String
        Dim status As String
        Try
            status = UserAccess.WriteJSON(str)
        Catch ex As Exception
            Return ex.Message
        End Try
    End Function

    Public Function SaveCompetencies(ByVal empId As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal competencyName As String, ByVal competencyDesc As String, ByVal actualCriticalIncident As String, ByVal selfReview As Decimal, ByVal finalScore As Decimal) As String
        Dim status As String
        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.SaveCompetencies(empId, lineNumber, jobLevel, goalType, competencyName, competencyDesc, actualCriticalIncident, selfReview, finalScore, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status

    End Function

    ''' <summary>
    ''' This functions deletes a goal/idp
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="lineNumber">Line Number</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteGoalIdp(ByVal empId As String, ByVal lineNumber As String) As String
        Dim status As String
        Try
            status = UserAccess.DeleteGoalIdp(empId, lineNumber)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
    Public Function SaveGoals(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalWeight As Decimal, ByVal selfRate As Decimal, mgrRate As Decimal) As String

        Dim status As String
        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.SaveGoals(empID, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, goalResult, compDate, goalWeight, selfRate, mgrRate, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
    ''' <param name="lastUpdate">Last updated by</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveGoalsMY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalWeight As Decimal, ByVal goalStatus As String, ByVal goalRemarks As String) As String
        Dim status As String
        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.SaveGoalsMY(empID, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, goalResult, compDate, goalWeight, goalStatus, goalRemarks, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
    Public Function SaveGoalsNY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal compDate As String, ByVal goalWeight As String) As String
        Dim status As String
        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.SaveGoalsNY(empID, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, compDate, goalWeight, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function


    Public Function SaveGoalsJSON(ByVal JsonStr As String) As String

        Dim status As String
        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.SaveGoalsJSON(JsonStr)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    '-----------------------------------------------------------------------------------------------------------------
    'Function saveIDP deprecated, please disregard this, this is mainly used for year end to retain status and remarks
    'Since there is a change to add status and remarks to IDP during year end. This function is deprecated
    'Instead the system uses the saveidpmy for saving idp during year end ;)
    '-Chikoy
    '-2/28/18
    '-----------------------------------------------------------------------------------------------------------------
    'Public Function SaveIDP(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, idpStatus As String, idpRemarks As String) As String
    '    Dim status As String

    '    Try
    '        Dim lastUpdate = AdminModule.GetWindowsUsername()
    '        status = UserAccess.SaveIDP(empID, lineNumber, jobLevel, goalDesc, goalMeasure, goalResult, compDate, lastUpdate, idpStatus, idpRemarks)
    '    Catch ex As Exception
    '        Return ex.Message
    '    End Try

    '    Return status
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
    Public Function SaveIDPMY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalStatus As String, ByVal goalRemarks As String) As String
        Dim status As String

        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()
            status = UserAccess.SaveIDPMY(empID, lineNumber, jobLevel, goalDesc, goalMeasure, goalResult, compDate, goalStatus, goalRemarks, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
    Public Function SaveIDPNY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String) As String
        Dim status As String

        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()
            status = UserAccess.SaveIDPNY(empID, lineNumber, jobLevel, goalDesc, goalMeasure, goalResult, compDate, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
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
    Public Function UpdateHeaderScores(ByVal empId As String, ByVal sec1Rate As Decimal, ByVal sec1CorpWeight As Decimal, ByVal sec1DivWeight As Decimal, ByVal sec1DeptWeight As Decimal, ByVal sec1IndWeight As Decimal, ByVal sec2Rate As Decimal, ByVal sec3Rate As Decimal, ByVal pmrRate As Decimal, ByVal pmrRateText As String, ByVal PMRCommentsEMP As String, PMRCommentsMGR As String) As String
        Dim status As String

        Try
            Dim lastUpdate = AdminModule.GetWindowsUsername()
            status = UserAccess.UpdateHeaderScores(empId, sec1Rate, sec1CorpWeight, sec1DivWeight, sec1DeptWeight, sec1IndWeight, sec2Rate, sec3Rate, pmrRate, pmrRateText, PMRCommentsEMP, PMRCommentsMGR, lastUpdate)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function logs login time
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveLoginTime(ByVal empId As String) As String
        Dim status As String

        Try
            status = UserAccess.SaveLoginTime(empId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    ''' <summary>
    ''' This function logs logout time
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveLogoutTime(ByVal empId As String) As String
        Dim status As String

        Try
            status = UserAccess.SaveLogoutTime(empId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    Public Function UploadGoalsJSON(ByVal JsonStr As String, ByVal GoalType As String, ByVal EmpId As String) As String

        Dim status As String
        Try
            'Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.UploadGoalsJSON(JsonStr, GoalType, EmpId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    Public Function LogoutAllEmployees() As String

        Dim status As String
        Try
            'Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.LogoutAllEmployees()
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function

    Public Function CheckLogoutStatusByEmployee(ByVal EmpId As String) As String

        Dim status As String
        Try
            'Dim lastUpdate = AdminModule.GetWindowsUsername()

            status = UserAccess.CheckLogoutStatusByEmployee(EmpId)
        Catch ex As Exception
            Return ex.Message
        End Try

        Return status
    End Function


End Module