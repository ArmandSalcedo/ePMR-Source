Option Strict On
Option Explicit On

Imports System.Data.SqlClient

Module UserAccess

    ' Note: This is the Data Access Layer for User Functions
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

        evalYear = sqlutil.executeQuery("SELECT EvalYear FROM tbl_pmr_t_Status WHERE Status like 'OPENED' OR IsRecentlyClosed = 1")

        Return evalYear
    End Function

    ''' <summary>
    ''' This function gets the list of goals of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of goals of a particular employee</returns>
    Public Function GetGoals(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim goals As New Structures.Response
        Dim evalYear As New Structures.Response
        Dim evalYearParam As String

        evalYear = GetEvalYear()
        evalYearParam = evalYear.data.Rows(0)(0).ToString

        '''goals = sqlutil.executeQuery("SELECT [EvalYear] ,[EmpID] ,[LineNumber], [JobLevel], [AppYear], [GoalType], [GoalDesc], [GoalMeasure], [GoalResult], [CompDate], GoalWeight, [SelfRate], [MgrRate], [Status], [Remarks] FROM vw_GoalsDetails WHERE (EmpID = '" & empId & "') AND (GoalType = 'Corp' OR  GoalType = 'DivDept' OR	GoalType = 'Ind') AND EvalYear = '" & evalYearParam & "' ORDER BY LineNumber")
        goals = sqlutil.executeQuery("EXEC sp_GetGoals '" & empId & "','" & evalYearParam & "'")

        Return goals
    End Function

    Public Function GetCoreLeadership(ByVal empId As String, ByVal evalYearParam As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim goals As New Structures.Response

        '''goals = sqlutil.executeQuery("SELECT [EvalYear] ,[EmpID] ,[LineNumber], [JobLevel], [AppYear], [GoalType], [GoalDesc], [GoalMeasure], [GoalResult], [CompDate], GoalWeight, [SelfRate], [MgrRate], [Status], [Remarks] FROM vw_GoalsDetails WHERE (EmpID = '" & empId & "') AND (GoalType = 'Corp' OR  GoalType = 'DivDept' OR	GoalType = 'Ind') AND EvalYear = '" & evalYearParam & "' ORDER BY LineNumber")
        goals = sqlutil.executeQuery("EXEC sp_GetCoreLeadership '" & empId & "','" & evalYearParam & "'")

        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of goals of a particular employee 
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of goals of a particular employee </returns>
    Public Function GetGoalsPMRClosed(ByVal EvalYear As String, ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim goals As New Structures.Response

        goals = sqlutil.executeQuery("SELECT [EvalYear] ,[EmpID] ,[LineNumber], [JobLevel], [AppYear], [GoalType], [GoalDesc], [GoalMeasure], [GoalResult], [CompDate], GoalWeight, [SelfRate], [MgrRate], [Status], [Remarks] FROM vw_GoalsDetails WHERE (EmpID = '" & empId & "') AND (GoalType = 'Corp' OR  GoalType = 'DivDept' OR	GoalType = 'Ind') AND EvalYear = '" & EvalYear & "' ORDER BY LineNumber")

        Return goals
    End Function

    ''' <summary>
    ''' This function gets the list of IDP of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of IDP of a particular employee</returns>
    Public Function GetIDP(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim idp As New Structures.Response
        Dim evalYear As New Structures.Response
        Dim evalYearParam As String

        evalYear = GetEvalYear()
        evalYearParam = evalYear.data.Rows(0)(0).ToString

        idp = sqlutil.executeQuery("SELECT [LineNumber], [GoalDesc] AS PerformanceExpectation, [GoalMeasure] AS CompetencyFunctional, [GoalResult] AS DevelopmentalActivity, [CompDate] AS ActivityDeadline, [Status], [Remarks], [Others] FROM vw_GoalsDetails WHERE(EmpID = '" & empId & "') AND (GoalType = 'IDP') AND EvalYear = '" & evalYearParam & "' ORDER BY LineNumber")

        Return idp
    End Function

    ''' <summary>
    ''' This function gets the list of IDP of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>list of IDP of a particular employee</returns>
    Public Function GetIDPPMRClosed(ByVal EvalYear As String, ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim idp As New Structures.Response

        idp = sqlutil.executeQuery("SELECT [LineNumber], [GoalDesc] AS PerformanceExpectation, [GoalMeasure] AS CompetencyFunctional, [GoalResult] AS DevelopmentalActivity, [CompDate] AS ActivityDeadline, [Status], [Remarks] FROM vw_GoalsDetails WHERE(EmpID = '" & empId & "') AND (GoalType = 'IDP') AND EvalYear = '" & EvalYear & "' ORDER BY LineNumber")

        Return idp
    End Function

    ''' <summary>
    ''' This function gets the list of core values of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation Year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of core values of a particular employee</returns>
    Public Function GetEmpCoreValuesPMRClosed(ByVal EvalYear As String, ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim coreValues As New Structures.Response

        coreValues = sqlutil.executeQuery("SELECT GoalDesc AS CompetencyName, GoalMeasure AS CompetencyDesc, GoalResult AS ActualCriticalIncident, SelfRate AS selfReview, MgrRate as finalScore, LineNumber FROM tbl_pmr_t_Details WHERE GoalType = 'CV' AND EmpID = '" & empId & "' AND EvalYear = '" & EvalYear & "' ORDER BY LineNumber")

        Return coreValues
    End Function

    ''' <summary>
    ''' This function gets the list of leadership values of a particular employee
    ''' when pmr review is close
    ''' </summary>
    ''' <param name="EvalYear">Evaluation year</param>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of leadership values of a particular employee</returns>
    Public Function GetEmpLeadershipPMRClosed(ByVal EvalYear As String, ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim coreValues As New Structures.Response

        coreValues = sqlutil.executeQuery("SELECT GoalDesc AS CompetencyName, GoalMeasure AS CompetencyDesc, GoalResult AS ActualCriticalIncident, SelfRate AS selfReview, MgrRate as finalScore, LineNumber FROM tbl_pmr_t_Details WHERE GoalType = 'CV' AND EmpID = '" & empId & "' AND EvalYear = '" & EvalYear & "' ORDER BY LineNumber")

        Return coreValues
    End Function

    ''' <summary>
    ''' This function gets the list of core values of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of core values of a particular employee</returns>
    Public Function GetEmpCoreValues(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim coreValues As New Structures.Response
        Dim evalYear As New Structures.Response
        Dim evalYearParam As String

        evalYear = GetEvalYear()
        evalYearParam = evalYear.data.Rows(0)(0).ToString

        coreValues = sqlutil.executeQuery("SELECT GoalDesc AS CompetencyName, GoalMeasure AS CompetencyDesc, GoalResult AS ActualCriticalIncident, SelfRate AS selfReview, MgrRate as finalScore, LineNumber FROM tbl_pmr_t_Details WHERE GoalType = 'CV' AND EmpID = '" & empId & "' AND EvalYear = '" & evalYearParam & "' ORDER BY LineNumber")

        Return coreValues
    End Function

    ''' <summary>
    ''' This function gets the list of leadership of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>List of leadership values of a particular employee</returns>
    Public Function GetEmpLeadership(ByVal empId As String) As Structures.Response
        Dim leadership As New Structures.Response
        Dim evalYear As New Structures.Response
        Dim evalYearParam As String

        evalYear = GetEvalYear()
        evalYearParam = evalYear.data.Rows(0)(0).ToString

        leadership = sqlutil.executeQuery("SELECT GoalDesc AS CompetencyName, GoalMeasure AS CompetencyDesc, GoalResult AS ActualCriticalIncident, SelfRate AS selfReview, MgrRate as finalScore, LineNumber FROM tbl_pmr_t_Details WHERE GoalType = 'L' AND EmpID = '" & empId & "' AND EvalYear = '" & evalYearParam & "' ORDER BY LineNumber")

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
        empId = empId.Replace("'", "''")

        Dim subordinates As New Structures.Response

        subordinates = sqlutil.executeQuery("SELECT LastName + ', ' + FirstName AS Name, SelfEmail, Status As PMSStatus FROM tbl_PMR_t_Header WHERE EmpID IN ( SELECT EmpID FROM tbl_PMR_m_Employee WHERE IDLineManager = '" & empId & "' OR IDLineManager2 = '" & empId & "') ORDER BY Name")

        Return subordinates
    End Function

    ''' <summary>
    ''' This function gets the pmr comments of an employee's PMR
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>pmr comments of an employee's PMR</returns>
    Public Function GetComments(ByVal empId As String, ByVal evalYear As String) As Structures.Response
        empId = empId.Replace("'", "''")
        evalYear = evalYear.Replace("'", "''")

        Dim comments As New Structures.Response

        comments = sqlutil.executeQuery("SELECT PMRCommentsEMP, PMRCommentsMGR FROM tbl_PMR_t_Header WHERE EmpID = '" & empId & "' AND EvalYear = '" & evalYear & "'")

        Return comments
    End Function

    ''' <summary>
    ''' This function gets the list of core values to initialize the 
    ''' core values of an employee if he/she haven't saved any
    ''' </summary>
    ''' <returns>List of core values</returns>
    Public Function GetCoreValues() As Structures.Response
        Dim coreValues As New Structures.Response

        coreValues = sqlutil.executeQuery("SELECT * FROM tbl_PMR_m_Competencies WHERE CompetencyType = 'CV' ORDER BY LineNumber")

        Return coreValues
    End Function

    ''' <summary>
    ''' This function is for "Employees" Report
    ''' Used by the HR 
    ''' </summary>
    ''' <param name="evalYear">Evaluation year</param>
    ''' <returns>"Employees" Report</returns>
    Public Function GetEmployeeReport(ByVal evalYear As String) As Structures.Response
        evalYear = evalYear.Replace("'", "''")
        Dim report As New Structures.Response

        report = sqlutil.executeQuery("SELECT * FROM vw_Employees WHERE EvalYear = '" & evalYear & "'")

        Return report
    End Function

    ''' <summary>
    ''' This function is for "Goal Details" Report
    ''' Used by the HR
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Goal Details" Report</returns>
    Public Function GetGoalDetailsReport(ByVal evalYear As String) As Structures.Response
        evalYear = evalYear.Replace("'", "''")
        Dim report As New Structures.Response

        report = sqlutil.executeQuery("SELECT * FROM vw_GoalsDetailReport WHERE EvalYear = '" & evalYear & "'")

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
        evalYear = evalYear.Replace("'", "''")
        Dim report As New Structures.Response

        report = sqlutil.executeQuery("SELECT * FROM vw_MidYearReport WHERE EvalYear = '" & evalYear & "'")

        Return report
    End Function

    ''' <summary>
    ''' This function is for "Completion Rate" Report
    ''' </summary>
    ''' <param name="evalYear">Evaluation Year</param>
    ''' <returns>"Completion Rate" Report</returns>
    Public Function GetPMRCompletionRateReport(ByVal evalYear As String) As Structures.Response
        evalYear = evalYear.Replace("'", "''")
        Dim report As New Structures.Response

        report = sqlutil.executeQuery("SELECT * FROM vw_PMRCompletionRateReport WHERE EvalYear = '" & evalYear & "'")

        Return report
    End Function

    ''' <summary>
    ''' This function gets the list of leadership values to initialize the 
    ''' leadership values of an employee if he/she haven't saved any
    ''' </summary>
    ''' <returns>List of leadership values</returns>
    Public Function GetLeadership() As Structures.Response
        Dim leadership As New Structures.Response

        leadership = sqlutil.executeQuery("SELECT * FROM tbl_PMR_m_Competencies WHERE CompetencyType = 'L' ORDER BY LineNumber")

        Return leadership
    End Function

    ''' <summary>
    ''' This functions gets the PMR Status of a particular employee
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>PMR Status of a particular employee</returns>
    Public Function CheckPMRHeaderStatus(ByVal empId As String) As Structures.Response
        empId = empId.Replace("'", "''")
        Dim pmrStatus As New Structures.Response
        pmrStatus = sqlutil.executeQuery("SELECT status FROM tbl_PMR_t_Header WHERE EmpID = '" & empId & "' AND EvalYear = (SELECT EvalYear FROM tbl_pmr_t_Status WHERE Status = 'OPENED' OR IsRecentlyClosed = 1)")
        Return pmrStatus
    End Function

    ''' <summary>
    ''' This functions deletes a goal/idp
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <param name="lineNumber">Line Number</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function DeleteGoalIdp(ByVal empId As String, ByVal lineNumber As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_DeleteGoal", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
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
    ''' <param name="lastUpdate">Last updated by</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveGoals(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalWeight As Decimal, ByVal selfRate As Decimal, mgrRate As Decimal, lastUpdate As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveGoalsClosing", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empID)
            cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@goalType", goalType)
            cmd.Parameters.AddWithValue("@goalDesc", goalDesc)
            cmd.Parameters.AddWithValue("@goalMeasure", goalMeasure)
            cmd.Parameters.AddWithValue("@goalResult", goalResult)
            cmd.Parameters.AddWithValue("@compDate", compDate)
            cmd.Parameters.AddWithValue("@goalWeight", goalWeight)
            cmd.Parameters.AddWithValue("@selfRate", vbNull)
            cmd.Parameters.AddWithValue("@mgrRate", mgrRate)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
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
    Public Function SaveGoalsMY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalWeight As Decimal, ByVal goalStatus As String, ByVal goalRemarks As String, lastUpdate As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveGoals", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empID)
            cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@goalType", goalType)
            cmd.Parameters.AddWithValue("@goalDesc", goalDesc)
            cmd.Parameters.AddWithValue("@goalMeasure", goalMeasure)
            cmd.Parameters.AddWithValue("@goalResult", goalResult)
            cmd.Parameters.AddWithValue("@compDate", compDate)
            cmd.Parameters.AddWithValue("@goalWeight", goalWeight)
            cmd.Parameters.AddWithValue("@selfRate", 0)
            cmd.Parameters.AddWithValue("@mgrRate", 0)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.AddWithValue("@goalStatus", goalStatus)
            cmd.Parameters.AddWithValue("@goalRemarks", goalRemarks)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function


    Public Function SaveGoalsJSON(ByVal JsonStr As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveGoalsClosingJson", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@Json", JsonStr)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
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
    ''' <param name="lastUpdate">Last updated by</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveGoalsNY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal compDate As String, ByVal goalWeight As String, ByVal lastUpdate As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveGoals", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empID)
            cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@goalType", goalType)
            cmd.Parameters.AddWithValue("@goalDesc", goalDesc)
            cmd.Parameters.AddWithValue("@goalMeasure", goalMeasure)
            cmd.Parameters.AddWithValue("@goalResult", "")
            cmd.Parameters.AddWithValue("@compDate", compDate)
            cmd.Parameters.AddWithValue("@goalWeight", goalWeight)
            cmd.Parameters.AddWithValue("@selfRate", 0)
            cmd.Parameters.AddWithValue("@mgrRate", 0)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.AddWithValue("@goalStatus", "")
            cmd.Parameters.AddWithValue("@goalRemarks", "")
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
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
    ''' <param name="lastUpdate">Last update by</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveCompetencies(ByVal empId As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalType As String, ByVal competencyName As String, ByVal competencyDesc As String, ByVal actualCriticalIncident As String, ByVal selfReview As Decimal, ByVal finalScore As Decimal, ByVal lastUpdate As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveCompetency", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@goalType", goalType)
            cmd.Parameters.AddWithValue("@competencyName", competencyName)
            cmd.Parameters.AddWithValue("@competencyDesc", competencyDesc)
            cmd.Parameters.AddWithValue("@actualCriticalIncident", actualCriticalIncident)
            cmd.Parameters.AddWithValue("@selfReview", selfReview)
            cmd.Parameters.AddWithValue("@finalScore", finalScore)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using

    End Function

    Public Function WriteJSON(ByVal str As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_WriteJSON", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@str", str)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using

    End Function

    '-----------------------------------------------------------------------------------------------------------------
    'Function saveIDP deprecated, please disregard this, this is mainly used for year end to retain status and remarks
    'Since there is a change to add status and remarks to IDP during year end. This function is deprecated
    'Instead the system uses the saveidpmy for saving idp during year end ;)
    '-Chikoy
    '-2/28/18
    '-----------------------------------------------------------------------------------------------------------------
    'Public Function SaveIDP(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, lastUpdate As String, idpStatus As String, idpRemarks As String) As String
    '    Using cnn As New SqlConnection(Server.ServerConnection)
    '        cnn.Open()

    '        Dim cmd As New SqlCommand("sp_SaveIDPClosing", cnn)
    '        cmd.CommandType = CommandType.StoredProcedure
    '        cmd.Parameters.AddWithValue("@empId", empID)
    '        cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
    '        cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
    '        cmd.Parameters.AddWithValue("@goalDesc", goalDesc)
    '        cmd.Parameters.AddWithValue("@goalMeasure", goalMeasure)
    '        cmd.Parameters.AddWithValue("@goalResult", goalResult)
    '        cmd.Parameters.AddWithValue("@compDate", compDate)
    '        cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
    '        cmd.Parameters.AddWithValue("@goalStatus", idpStatus)
    '        cmd.Parameters.AddWithValue("@goalRemarks", idpRemarks)
    '        cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
    '        cmd.Parameters("@status").Direction = ParameterDirection.Output
    '        cmd.ExecuteNonQuery()

    '        Return cmd.Parameters("@status").Value.ToString()
    '        cnn.Close()
    '    End Using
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
    ''' <param name="lastUpdate">Last updated by</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveIDPMY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, ByVal goalStatus As String, ByVal goalRemarks As String, lastUpdate As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveIDP", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empID)
            cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@goalDesc", goalDesc)
            cmd.Parameters.AddWithValue("@goalMeasure", goalMeasure)
            cmd.Parameters.AddWithValue("@goalResult", goalResult)
            cmd.Parameters.AddWithValue("@compDate", compDate)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.AddWithValue("@goalStatus", goalStatus)
            cmd.Parameters.AddWithValue("@goalRemarks", goalRemarks)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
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
    ''' <param name="lastUpdate">Last updated by</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveIDPNY(ByVal empID As String, ByVal lineNumber As String, ByVal jobLevel As String, ByVal goalDesc As String, ByVal goalMeasure As String, ByVal goalResult As String, ByVal compDate As String, lastUpdate As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveIDP", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empID)
            cmd.Parameters.AddWithValue("@lineNumber", lineNumber)
            cmd.Parameters.AddWithValue("@jobLevel", jobLevel)
            cmd.Parameters.AddWithValue("@goalDesc", goalDesc)
            cmd.Parameters.AddWithValue("@goalMeasure", goalMeasure)
            cmd.Parameters.AddWithValue("@goalResult", goalResult)
            cmd.Parameters.AddWithValue("@compDate", compDate)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.AddWithValue("@goalStatus", "")
            cmd.Parameters.AddWithValue("@goalRemarks", "")
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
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
    ''' <param name="lastUpdate">Last updated by</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function UpdateHeaderScores(ByVal empId As String, ByVal sec1Rate As Decimal, ByVal sec1CorpWeight As Decimal, ByVal sec1DivWeight As Decimal, ByVal sec1DeptWeight As Decimal, ByVal sec1IndWeight As Decimal, ByVal sec2Rate As Decimal, ByVal sec3Rate As Decimal, ByVal pmrRate As Decimal, ByVal pmrRateText As String, ByVal PMRCommentsEMP As String, PMRCommentsMGR As String, ByVal lastUpdate As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UpdateHeaderScores", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.AddWithValue("@sec1Rate", sec1Rate)
            cmd.Parameters.AddWithValue("@sec1CorpWeight", sec1CorpWeight)
            cmd.Parameters.AddWithValue("@sec1DeptWeight", sec1DivWeight)
            cmd.Parameters.AddWithValue("@sec1DeptWeight", sec1DeptWeight)
            cmd.Parameters.AddWithValue("@sec1IndWeight", sec1IndWeight)
            cmd.Parameters.AddWithValue("@sec2Rate", sec2Rate)
            cmd.Parameters.AddWithValue("@sec3Rate", sec3Rate)
            cmd.Parameters.AddWithValue("@pmrRate", pmrRate)
            cmd.Parameters.AddWithValue("@pmrRateText", pmrRateText)
            cmd.Parameters.AddWithValue("@PMRCommentsEMP", PMRCommentsEMP)
            cmd.Parameters.AddWithValue("@PMRCommentsMGR", PMRCommentsMGR)
            cmd.Parameters.AddWithValue("@lastUpdate", lastUpdate)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    ''' <summary>
    ''' This function logs login time
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveLoginTime(ByVal empId As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveLoginTime", cnn)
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
    ''' This function logs logout time
    ''' </summary>
    ''' <param name="empId">Employee ID</param>
    ''' <returns>1 if successful 0 if not</returns>
    Public Function SaveLogoutTime(ByVal empId As String) As String
        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_SaveLogoutTime", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@empId", empId)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    Public Function UploadGoalsJSON(ByVal JsonStr As String, ByVal GoalType As String, ByVal EmpId As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_UploadGoalsClosingJson", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@Json", JsonStr)
            cmd.Parameters.AddWithValue("@GoalType", GoalType)
            cmd.Parameters.AddWithValue("@EmpId", EmpId)
            cmd.Parameters.Add("@status", SqlDbType.VarChar, 2)
            cmd.Parameters("@status").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@status").Value.ToString()
            cnn.Close()
        End Using
    End Function

    Public Function LogoutAllEmployees() As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_LogoutAllEmployees", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.ExecuteNonQuery()

            Return "1"
            cnn.Close()
        End Using
    End Function

    Public Function CheckLogoutStatusByEmployee(ByVal EmpId As String) As String

        Using cnn As New SqlConnection(Server.ServerConnection)
            cnn.Open()

            Dim cmd As New SqlCommand("sp_CheckLogoutStatusByEmployee", cnn)
            cmd.CommandType = CommandType.StoredProcedure
            cmd.Parameters.AddWithValue("@I_EMP_ID", EmpId)
            cmd.Parameters.Add("@I_STATUS", SqlDbType.VarChar, 2)
            cmd.Parameters("@I_STATUS").Direction = ParameterDirection.Output
            cmd.ExecuteNonQuery()

            Return cmd.Parameters("@I_STATUS").Value.ToString()
            cnn.Close()
        End Using
    End Function

End Module