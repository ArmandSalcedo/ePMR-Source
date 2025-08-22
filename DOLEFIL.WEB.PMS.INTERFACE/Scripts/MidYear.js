/*
-----------------------------------------------------------------------------------
| This function follows security module checking if the user has rights to access |
| this page else redirects to access denied                                       |
| Uses local storage                                                              |
| reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
-----------------------------------------------------------------------------------
*/
$(document).ready(function () {

    if (localStorage.getItem("pms_empId") === null) {
        window.location.href = "/Forms/accessdenied.aspx";
    }
    else {
        var isGranted = CheckAccess(CLDecrypt(localStorage.getItem("pms_SID")));

        if (isGranted >= 1) {
            if (CLDecrypt(localStorage.getItem('pms_appYear')) == 'MY') {
                InitMidYear();

                $(document).ajaxStart(function () {
                    $("#loadingDiv").show();
                });

                $(document).ajaxStop(function () {
                    $("#loadingDiv").hide();
                });
            }
            else {
                var appYear = CLDecrypt(localStorage.getItem('pms_appYear'));
                var dispAppYear;

                if (CLDecrypt(localStorage.getItem('pms_appYear')) == 'CY') {
                    dispAppYear = 'Year End Review';
                }
                else if (CLDecrypt(localStorage.getItem('pms_appYear')) == 'MY') {
                    dispAppYear = 'Mid-Year Review';
                }
                else {
                    dispAppYear = 'New-Year Review'
                }

                swal({
                    type: 'error',
                    text: "Current review form to be accessed is for " + dispAppYear + ". Please log in again.",
                    confirmButtonText: 'Log in'
                }).then(function () {
                    window.location.href = "/../index.aspx";
                    localStorage.clear();
                });
            }
        }
        else {
            window.location.href = "/Forms/accessdenied.aspx";
        }
    }

    setTimeout(function () {
        $jobLevel = $('#txtJobLevel').val();
        if ($jobLevel == 'DIRECTOR') {
            $('#prgBarDivDept').show();
            $('#tblSection1GuideDirector').show()
            $('#tblSection1Guide').hide()
            $('#prgBarDiv').hide();
            $('#prgBarDept').hide();
        } else {
            $('#prgBarDivDept').hide();
            $('#tblSection1GuideDirector').hide();
            $('#tblSection1Guide').show();
            $('#prgBarDiv').show();
            $('#prgBarDept').show();
        }

        var table = $('#tblSection4').DataTable();
        var infoGoals = table.page.info();
        var rowCountGoals = infoGoals.recordsTotal;
        for (let x = 0; x <= rowCountGoals; x++) {
            $('#CompetencyFunctional' + x).on('change', function () {
                var competency = $('#CompetencyFunctional' + x).val();
                if (competency == 'Others') {
                    $('#CompentencyOthers' + x).show();
                } else {
                    $('#CompentencyOthers' + x).hide();
                }
            });
            var competency = $('#CompetencyFunctional' + x).val();
            if (competency == 'Others') {
                $('#CompentencyOthers' + x).show();
            } else {
                $('#CompentencyOthers' + x).hide();
            }
        }
        GetDistByJobLvl($jobLevel);
    }, 3000);
});
/*
------------------------------------------------------------------------------------
| This functions initializes mid year review and runs the required functions       |
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/

function Timer(duration, display) {
    var timer = duration, hours, minutes, seconds;
    setInterval(function () {
        hours = parseInt((timer / 3600) % 24, 10);
        minutes = parseInt((timer / 60) % 60, 10);
        seconds = parseInt(timer % 60, 10);

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.text(hours + ":" + minutes + ":" + seconds);
        if (hours != '00' && minutes != '00' && seconds != '00') {
            rememberMe(hours, minutes, seconds);
        }

        --timer;
    }, 1000);
}

function rememberMe(hours, min, sec) {
    //this function stores the time as a local storage incase the page refresh
    if (typeof (Storage) !== "undefined") {
        localStorage.setItem("hrs", hours);
        localStorage.setItem("min", min);
        localStorage.setItem("sec", sec);
    } else {
        $("status").innerHTML = "Ooh my, your browser doesn't support web storage";
    }
}
function InitMidYear() {

    if(CLDecrypt(localStorage.getItem("pms_isPMRClosed")) == '1'){
        $('#options').remove();
        $('#statusMessage').show();
        $('#txtStatusMessage').text('Note: PMR is currently close, any changes to the PMR will not take effect.');
        $('#btnaddgoal').remove();
        $('#btndeleteidp').remove();
        $('#btnaddidp').remove();
        $('#btnaddgoal').remove();
    }

    GetReviewInfo();

    $('#collapsiblemenu').collapse({
        toggle: true
    });

    $('#collapsibleoptions').collapse({
        toggle: true
    });

    var isHidden = 1;

    $('#btnList').on('click', function () {
        if (isHidden == 0) {
            $('#navBar').show();
            $('#mainContent').removeClass('col-12');
            $('#mainContent').addClass('col-10');
            isHidden = 1;
        } else {
            $('#navBar').hide();
            $('#mainContent').removeClass('col-10');
            $('#mainContent').addClass('col-12');
            isHidden = 0;
        }
    });

    $('#menubutton').on('click', function () {
        var isExpanded = $('#collapsiblemenu').attr("aria-expanded");

        if (isExpanded == "true") {
            $('#collapsiblemenu').collapse('hide');
            $('#collapsiblemenu').attr({ "aria-expanded": "false" });
            $('#menuicon').toggleClass("down");
        }
        else {
            $('#collapsiblemenu').collapse('show');
            $('#collapsiblemenu').attr({ "aria-expanded": "true" });
            $('#menuicon').toggleClass("down");
        }
    });

    $('#optionsbutton').on('click', function () {
        var isExpanded = $('#collapsibleoptions').attr("aria-expanded");

        if (isExpanded == "true") {
            $('#collapsibleoptions').collapse('hide');
            $('#collapsibleoptions').attr({ "aria-expanded": "false" });
            $('#optionsicon').toggleClass("down");
        }
        else {
            $('#collapsibleoptions').collapse('show');
            $('#collapsibleoptions').attr({ "aria-expanded": "true" });
            $('#optionsicon').toggleClass("down");
        }
    });

    $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
    $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");

    $('#pmrHeader').show();
    $('#divGoals').hide();
    $('#divCompetencies').hide();
    $('#divIdp').hide();
    $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();

    $('#btnEmployeeHeader').on('click', function () {
        $('#pmrHeader').show();
        $('#divGoals').hide();
        $('#divCompetencies').hide();
        $('#divIdp').hide();
        $('#divPerformanceSummary').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection5').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').show();
        $('#divCompetencies').hide();
        $('#divIdp').hide();
        $('#divPerformanceSummary').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $('#btnSection5').removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu")

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection2').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').hide();
        $('#divCompetencies').show();
        $('#divIdp').hide();
        $('#divPerformanceSummary').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection3').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').hide();
        $('#divCompetencies').hide();
        $('#divIdp').hide();
        $('#divPerformanceSummary').show();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection4').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').hide();
        $('#divCompetencies').hide();
        $('#divIdp').show();
        $('#divPerformanceSummary').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnaddgoal').on('click', function () {
        var table = $('#tblSection1').DataTable();
        table.row.add([]).draw(false);

        var info = table.page.info();
        var rowCount = info.recordsTotal;
        for (i = 1; i <= rowCount; i++) {
            WSGoalWeightValidation(i, rowCount);
            WSGoalTypeValidation(i, rowCount)
        }
        $('#GoalWeight' + rowCount).val(0);
        $jobLevel = $('#txtJobLevel').val();
        if ($jobLevel == 'DIRECTOR') {
            InitWSGoalWeightValidationDirector(1, rowCount);
        } else {
            InitWSGoalWeightValidation(1, rowCount);
        }

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if($(this).val() == ''){
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function(){
            if($(this).val() == ''){
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            $jobLevel = $('#txtJobLevel').val();
            if ($jobLevel == 'DIRECTOR') {
                InitWSGoalWeightValidationDirector(1, rowCountGoals);
            } else {
                InitWSGoalWeightValidation(1, rowCountGoals);
            }
        });
    });

    
    $('#btnaddidp').on('click', function () {
        var table = $('#tblSection4').DataTable();
        table.row.add([]).draw(false);
    });

    $('#btndeletegoal').on('click', function () {
        swal({
            text: 'Are you sure you want to delete the last row of your goal?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            var table = $('#tblSection1').DataTable();
            var info = table.page.info();
            var rowCount = info.recordsTotal;

            if (rowCount > 1) {
             DeleteGoal($('#txtEmpId').val(), rowCount + 5000)
         }
     });
    });

    $('#btndeleteidp').on('click', function () {
        swal({
            text: 'Are you sure you want to delete the last row of your IDP?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            var table = $('#tblSection4').DataTable();
            var info = table.page.info();
            var rowCount = info.recordsTotal;

            if (rowCount > 1) {
             DeleteIDP($('#txtEmpId').val(), rowCount + 4000)
         }
     });
    });

    $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();

    $empId = localStorage.getItem("pms_empId");

    if (CLDecrypt(localStorage.getItem("pms_editablePMR")) == '1') {
        InitIDP($empId);
        $('#divGoalWeight').show();
    }
    else {
        InitIDPNotEditable($empId);
        $('#divGoalWeight').show();
    }
    InitHeader(localStorage.getItem("pms_username"));

    $('#btnCancelEmail').on('click', function () {
        $('#emailModal').modal('hide');
    });

    $section2paragraph = "This section is used to document the Performance expectations against the Core Values, Core Competencies and Leadership Competencies.  Employee and line manager should collectively define the expected results and/or behaviours for each of the competencies.  Line Manager and employee should update the competencies at the first half of the year and as needed throughout the year. Competencies in this sheet will be supported by Critical Incident/s (CIs). CIs describe when, where, and how an employee has exhibited a particular competency. CIs are classified into Positive and Negative Critical Incidents. <br><br>";
    $section3paragraph = "In order to determine the Employee’s overall performance rating, please accomplish each SECTION SCORESHEET. Kindly refer to the previous pages and transfer the values to the tables below in order to complete this final section. The formula for obtaining weighted scores is as follows: Score x Weight = Weighted Score; add all Weighted Scores to arrive at the Overall Score.";
    $section4paragraph = "Document specific training and development requirements and/or activities (developmental assignment, projects, knowledge, skills and behaviors) discussed and agreed with your Line Manager at the start of the year that would directly support achievement of set performance goals/objectives, as well as support opportunities for Employee to realize full potential.";
    $section5paragraph = "Guideline for setting objectives: Specific Objectives should be set using the SMART criteria <br> "
    + "<b>Specific:</b> Objectives should be specific and clear not vague and general. Specific objectives should include verb acting on a noun that specifies what will be done and identifies end results."
    + " <br> <b>Measurable:</b> Objectives must be measurable both at the beginning and at the end of the period. Measures are related to the standards applicable to the objective and the job. "
    + "<br> <b>Attainable:</b> Objectives must be challenging, stretched but achievable and realistic by due date. Easy or too difficult objectives are de-motivating and detrimental for the company. Observation and knowledge of capability, drive and motivation, past achievements, external requirements, demands of the situation, among others are used to evaluate and set stretch objectives."
    + "<br> <b>Relevant:</b> Objectives must be relevant and aligned towards achievement of set business objectives for the year."
    + "Time Bounded: all objectives need to have a deadline.";

    $('#section1Instruction').html($section5paragraph);
    $('#section2Instruction').html($section2paragraph);
    $('#section3Instruction').html($section3paragraph);
    $('#section4Instruction').html($section4paragraph);

    $('#btnSendEmail').on('click', function () {
        
        if ($sendStatus = 'SENDTOLINE1') {
            $employeeId = $('#txtEmpId').val();
            $encryptedEmpId = CLEncrypt($('#txtEmpId').val());
            $empName = $("#empName").val();
            $empEmail = $('#empEmail').val();
            $approverName = $("#nextApproverName").val();
            $approverEmail = $('#nextApproverEmail').val();
            $senderRemarks = $('#approverRemarks').val();
            $evalYear = $('#txtEvalYear').val();
            $url = GetReviewUrl();
            $pmrMonitoring = GetPMRMonitoringAddress();

            $mailSubject = "Mid Year - Goals for i" + $evalYear + " of " + $empName;
            $mailBody = "Sent to Approver 1" + "<br><br>Dear Sir/Ma'am" + "<br><br> Please see the link of my performance evaluation for your comments and/or approval."
            + "<br><br>Link: " + $url + "empId=" + $encryptedEmpId + "&user=" + localStorage.getItem("pms_username") + "&appUser=" + CLEncrypt($('#txtAdLineManager1').val())
            + "<br><br>Remarks: " + $senderRemarks + "<br>" + "<br><br> Regards,<br>" + $empEmail;
            $mailTo = $approverEmail;

            var mailCcArray = new Array($empEmail, $pmrMonitoring);
            UpdatePMRSentDate($employeeId);
            AutoSavePMS($employeeId, 'Sent2App1', $mailTo, mailCcArray, $mailBody, $mailSubject);
            $('#emailModal').modal('hide');
        }
    });

    $('#emailModal').on('hidden.bs.modal', function () {
        $('#empName').val('');
        $('#empEmail').val('');
        $('#approverName').val('');
        $('#approverEmail').val('');
        $('#nextApproverEmail').val('');
        $('#approverRemarks').val('');
    });

    $('#btnInstructions').on('click', function () {
        $section1 = "<h6>Section 1 - Goals</h6>This section is composed of four (4) columns. Columns I to IV must be filled out at the start of the Performance Management Cycle. Performance levels are operationally defined in Column II (as Performance Measures) to serve as basis for assigning a specific score. Weights in Column IV should add up to 100%."
        + "<br><br>" + "Corporate Goals - The first goals must be enlisted and given weight according to the assigned values per Job Level.  The goals are  pre-set by the Top Management after the Dolefil Strategic Plan and will therefore be incorporated in every Dolefil Employee's goals."

        + "<br><br>" + "Division Objectives -   List 3 - 5 objectives that are critical and vital to the success of the business objectives and for which the division is accountable in i" + CLDecrypt(localStorage.getItem('pms_evalYear')) + ".  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the division and are aligned to Dolefil business objectives and results."

        + "<br><br>" + "Individual- List 3 - 5 goals that the employee is accountable in i" + CLDecrypt(localStorage.getItem('pms_evalYear')) + ".  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the employee and align to Dolefil business objectives and results. <br><br>";

        $section2 = "<h6>Section 2 - Competencies</h6>This section is used to document the Performance expectations against the Core Values, Core Competencies and Leadership Competencies.  Employee and line manager should collectively define the expected results and/or behaviours for each of the competencies.  Line Manager and employee should update the competencies at the first half of the year and as needed throughout the year. Competencies in this sheet will be supported by Critical Incident/s (CIs). CIs describe when, where, and how an employee has exhibited a particular competency. CIs are classified into Positive and Negative Critical Incidents. <br><br>";

        $section4 = "<h6>Section 4 - Individual Development Plan</h6>Document specific training and development requirements and/or activities (developmental assignment, projects, knowledge, skills and behaviors) discussed and agreed with your Line Manager at the start of the year that would directly support achievement of set performance goals/objectives, as well as support opportunities for Employee to realize full potential."

        $('#txtInstructions').html($section1 + $section4);

        $('#instructionModal').modal('show');
    });

    $('#btnSendToRatee').on('click', function () {
        $empName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
        $empEmail = $('#txtEmail').val();
        $nextApproverName = $('#txtNameLineManager1').val();
        $nextApproverEmail = $('#txtEmailLineManager1').val();

        $('#empName').val($empName);
        $('#empEmail').val($empEmail);

        $('#nextApprover').hide();
        $('#currentApprover').hide();
        $('#btnSendEmail').val('Send');
        $('#emailModalTitle').text('Send to Ratee');
        $('#emailModal').modal('show');

        $sendStatus = 'SENDTORATEE';
    });

    $('#btnSendToLine1').on('click', function () {
        $empName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
        $empEmail = $('#txtEmail').val();
        $nextApproverName = $('#txtNameLineManager1').val();
        $nextApproverEmail = $('#txtEmailLineManager1').val();

        $('#empName').val($empName);
        $('#empEmail').val($empEmail);
        $('#nextApprover').show();
        $('#currentApprover').hide();
        $('#nextApproverName').val($nextApproverName);
        $('#nextApproverEmail').val($nextApproverEmail);
        $('#btnSendEmail').val('Send');
        $('#emailModalTitle').text('Send to Line Manager 1');
        $('#emailModal').modal('show');

        $sendStatus = 'SENDTOLINE1';
    });

    $('#btnSendToLine2').on('click', function () {
        $('#emailModalTitle').val('Send to Line 2');
        $('#nextApprover').show();
        $('#currentApprover').show();

        $empName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
        $empEmail = $('#txtEmail').val();
        $approverName = $('#txtNameLineManager1').val();
        $approverEmail = $('#txtEmailLineManager1').val();
        $nextApproverName = $('#txtNameLineManager2').val();
        $nextApproverEmail = $('#txtEmailLineManager2').val();

        $('#empName').val($empName);
        $('#empEmail').val($empEmail);
        $('#approverName').val($approverName);
        $('#approverEmail').val($approverEmail);
        $('#nextApproverName').val($nextApproverName);
        $('#nextApproverEmail').val($nextApproverEmail);
        $('#btnSendEmail').val('Approve & Send');
        $('#emailModalTitle').text('Send to Line Manager 2');
        $('#emailModal').modal('show');

        $sendStatus = 'SENDTOLINE2';
    });

    $('#sendToHr').on('click', function () {
        $empName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
        $empEmail = $('#txtEmail').val();
        $approverName = $('#txtNameLineManager2').val();
        $approverEmail = $('#txtEmailLineManager2').val();

        $('#nextApprover').hide();
        $('#currentApprover').show();

        $('#empName').val($empName);
        $('#empEmail').val($empEmail);
        $('#approverName').val($approverName);
        $('#approverEmail').val($approverEmail);
        $('#btnSendEmail').val('Approve & Send');
        $('#emailModalTitle').text('Send to HR');
        $('#emailModal').modal('show');
        $sendStatus = 'SENDTOHR';
    });

    $('#btnSaveGoals').on('click', function () {
        swal({
            text: 'Are you sure you want save changes?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            SavePMS();
        });
    });
}

/*
------------------------------------------------------------------------------------
| This functions initializes pmr header                                            |
| Uses local storage and ajax                                                      |
| Reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
|            https://jquery.com/                                                   |
|            http://api.jquery.com/jquery.ajax/                                    |
------------------------------------------------------------------------------------
*/
function InitHeader(username) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/CheckAccount",
        data: JSON.stringify({ adAccount: CLDecrypt(username) }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {
                $('#txtEmpId').val(myData.data[0]["EmpID"]);
                $('#txtLastName').val(myData.data[0]["LastName"]);
                $('#txtFirstName').val(myData.data[0]["FirstName"]);
                $('#txtEmail').val(myData.data[0]["SelfEmail"]);
                $('#txtJobLevel').val(myData.data[0]["JobLevel"]);
                $('#txtPositionTitle').val(myData.data[0]["Position"]);
                $('#txtHireDate').val(moment(myData.data[0]["HireDate"]).format('MM/DD/YYYY'));
                $('#txtDepartment').val(myData.data[0]["Department"]);
                $('#txtDivision').val(myData.data[0]["Division"]);
                $('#txtNameLineManager1').val(myData.data[0]["LineManager"]);
                $('#txtEmailLineManager1').val(myData.data[0]["LineManagerEmail"]);
                $('#txtNameLineManager2').val(myData.data[0]["LineManager2"]);
                $('#txtEmailLineManager2').val(myData.data[0]["LineManager2Email"]);
                $('#txtPmsStatus').val(myData.data[0]["Status"]);
                $('#txtEvalYear').val(myData.data[0]["EvalYear"]);
                $('#txtIdLineManager1').val(myData.data[0]["IDLineManager"]);
                $('#txtIdLineManager2').val(myData.data[0]["IDLineManager2"]);
                InitTblSection1Validation();

                var empId = $('#txtEmpId').val();

                CheckLogoutStatusByEmployee(empId);

                $pmsStatus = myData.data[0]["Status"].toUpperCase();

                if ($pmsStatus == 'UPDATED') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": "10"
                    });
                    $('#txtPmsProgress').css('width', '10%');
                    $("#txtPmsProgress").text("10%");

                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#sendToRatee').hide();
                }
                else if ($pmsStatus == 'SAVED') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": "20"
                    });
                    $('#txtPmsProgress').css('width', '20%');
                    $("#txtPmsProgress").text("20%");

                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#sendToRatee').hide();
                }
                else if ($pmsStatus == 'SENT2RATEE') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": "30"
                    });
                    $('#txtPmsProgress').css('width', '30%');
                    $("#txtPmsProgress").text("30%");

                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#sendToRatee').hide();
                }
                else if ($pmsStatus == 'SENT2APP1' && myData.data[0]["IDLineManager2"] == '') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-warning",
                        "aria-valuenow": "50"
                    });
                    $('#txtPmsProgress').css('width', '50%');
                    $("#txtPmsProgress").text("50%");

                    $('#sendToRatee').hide();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#btndeleteidp').hide();
                    $('#btndeletegoal').hide();
                    $('#btnaddgoal').hide();
                    $('#btnaddidp').hide();
                    $('#statusMessage').show();
                }
                else if ($pmsStatus == 'SENT2APP1' && myData.data[0]["IDLineManager2"] != '') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-warning",
                        "aria-valuenow": "50"
                    });
                    $('#txtPmsProgress').css('width', '50%');
                    $("#txtPmsProgress").text("50%");

                    $('#sendToRatee').hide();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#btndeleteidp').hide();
                    $('#btndeletegoal').hide();
                    $('#btnaddgoal').hide();
                    $('#btnaddidp').hide();
                    $('#statusMessage').show();
                }
                else if ($pmsStatus == 'SENT2APP2') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                        "aria-valuenow": "75",
                    });
                    $('#txtPmsProgress').css('width', '75%');
                    $("#txtPmsProgress").text("75%");

                   $('#sendToRatee').hide();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#btndeleteidp').hide();
                    $('#btndeletegoal').hide();
                    $('#btnaddgoal').hide();
                    $('#btnaddidp').hide();
                    $('#statusMessage').show();
                }
                else if ($pmsStatus == 'SENT2HR') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                        "aria-valuenow": "100",
                    });
                    $('#txtPmsProgress').css('width', '100%');
                    $("#txtPmsProgress").text("100%");

                    $('#sendToRatee').hide();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#btndeleteidp').hide();
                    $('#btndeletegoal').hide();
                    $('#btnaddgoal').hide();
                    $('#btnaddidp').hide();
                    $('#statusMessage').show();
                }

                if (localStorage.getItem("pms_isNonAD") == '1' && ($('#txtEmail').val().toUpperCase() == 'NO EMAIL' || $('#txtEmail').val() == '' || $('#txtNameLineManager1').val() == '')) {
                    $('#saveGoals').show();
                    $('#sendToRatee').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#btndeleteidp').hide();
                    $('#btndeletegoal').hide();
                    $('#btnaddgoal').hide();
                    $('#btnaddidp').hide();
                    $('#statusMessage').show();
                }
            }
            else {
                swal({
                    type: 'error',
                    text: 'No record is found for your account. Please contact support for registration'
                })
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    }).done(function () {

        GetSignatureNames();
        GetApprovalDates($('#txtEmpId').val());

        $IDLineManager1 = $('#txtIdLineManager1').val();
        $IDLineManager2 = $('#txtIdLineManager2').val();

        if ($IDLineManager1 != "") {
            GetLineManagerAd();
        }

        if ($IDLineManager2 != "") {
            GetLineManager2Ad();
        }
    });
}

/*
---------------------------------------------------------------------------------------------
| This functions initializes section 1(GOALS) table                                         |
| Uses local storage, html data attribute and ajax                                          |
| The table is initialized as jquery datatable                                              |
| Reference: (Datatables) https://datatables.net/                                           |
|            https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
function InitTblSection1(empId) {
    $('#tblSection1').DataTable().destroy();
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetGoals",
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                var dataLength = myData.data.length;

                $('#tblSection1').DataTable({
                    "scrollX": true,
                    scrollY: "500px",
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    responsive: true,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        title: 'Goal Type',
                        data: 'GoalType',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            $jobLevel = $('#txtJobLevel').val();
                            if ($jobLevel == 'DIRECTOR') {
                                if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Corp') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'DivDept') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='DivDept' selected>DivDept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind' selected>Ind</option></select>");
                                }
                            } else {
                                if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Corp') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + " style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Div') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='Div' selected>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Dept') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept' selected>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'selected>Ind</option></select>");
                                }
                            }

                            /*$('#goalType' + rowIndex).prop('disabled', true)*/

                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "GoalDesc",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "30%"
                    },
                    {
                        title: 'Performance Measure 1',
                        data: "GoalMeasure1",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure1-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure1-' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure1-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 2',
                        data: "GoalMeasure2",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure2-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure2-' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure2-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 3',
                        data: "GoalMeasure3",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure3-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure3-' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure3-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 4',
                        data: "GoalMeasure4",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure4-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure4-' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure4-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 5',
                        data: "GoalMeasure5",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure5-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure5-' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure5-' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "CompDate",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "15px"
                    },
                    {
                        data: "GoalWeight",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "0";
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="font-weight:bold; text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="font-weight:bold; text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else {
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="font-weight:bold; text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }

                            return select.prop("outerHTML");
                        },
                        width: "10px"
                    },
                    {
                        data: "Status",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;' ><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data === undefined) {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;' ><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'On-track') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;' ><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Done') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;' ><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done' selected>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Overdue') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;' ><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue' selected>Overdue</option></select>");
                            }
                            else {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;' ><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }

                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "Remarks",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="goalRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="goalRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="goalRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "20%"
                    }
                    ]
                });
}
},
error: function (xhr, err) {
    alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
    alert("responseText: " + xhr.responseText);
}
}).done(function () {
    var table = $('#tblSection1').DataTable();
    var rowCount = table.data().count();

    for (i = 1; i <= rowCount; i++) {
        WSGoalWeightValidation(i, rowCount);
        WSGoalTypeValidation(i, rowCount)
    }

    InitWSGoalWeightValidation(1, rowCount);

   $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
    });

    $('.onlynumber').on('focus', function () {
            this.select();

            if($(this).val() == ''){
                $(this).val(0);
            }
        });

    $('.onlynumber').on('blur', function(){
            if($(this).val() == ''){
                $(this).val(0);
            }
                var tableGoals = $('#tblSection1').DataTable();
                var infoGoals = tableGoals.page.info();
                var rowCountGoals = infoGoals.recordsTotal;
                InitWSGoalWeightValidation(1, rowCountGoals);
    });
});
}

/*
---------------------------------------------------------------------------------------------
| This functions initializes section 4(IDP) table                                           |
| Uses local storage, html data attribute and ajax                                          |
| The table is initialized as jquery datatable                                              |
| Reference: (Datatables) https://datatables.net/                                           |
|            https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
function InitIDP(empId) {
    $('#tblSection4').DataTable().destroy();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetIDP",
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                var dataLength = myData.data.length;

                $('#tblSection4').DataTable({
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        data: "PerformanceExpectation",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }

                            return select.prop("outerHTML");
                        },
                        width: "300px"
                    },
                    {
                        data: "CompetencyFunctional",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            _rows = rowIndex;
                            if (data === null) {
                                $empId = localStorage.getItem("pms_empId");
                                $encryptedEvalYear = localStorage.getItem("pms_evalYear");
                                GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowIndex, data);
                                select = $("<select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' style='height: 12px; width: 84%;'></select><input type='text' value='" + data + "' class='form-control form-control-sm sec1td' id='CompentencyOthers" + rowIndex + "' style='text-align: center; width: 100 %; color: black; padding-right: 0px; padding-left: 0px;'>");
                            }
                            else if (data === undefined) {
                                $empId = localStorage.getItem("pms_empId");
                                $encryptedEvalYear = localStorage.getItem("pms_evalYear");
                                GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowIndex, data);
                                select = $("<select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' style='height: 12px; width: 84%;'></select><input type='text' value='" + data + "' class='form-control form-control-sm sec1td' id='CompentencyOthers" + rowIndex + "' style='text-align: center; width: 100 %; color: black; padding-right: 0px; padding-left: 0px;'>");
                            }
                            else {
                                //$('#CompetencyFunctional' + rowIndex).val(data);
                                data = data.replace(/["]/g, "");
                                select = $("<div><select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' style='height: 12px; width: 84%;'></select><textarea value='' class='form-control form-control-sm sec1td' id='CompentencyOthers" + rowIndex + "' style='width:90%; color: black; padding-right: 10px; padding-left: 10px;margin-top:0.5em'></textarea></div>");
                                $empId = localStorage.getItem("pms_empId");
                                $encryptedEvalYear = localStorage.getItem("pms_evalYear");
                                GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowIndex, data);
                                if (data == 'Others') {
                                    $('#CompentencyOthers' + rowIndex).show();
                                    $('#CompentencyOthers' + rowIndex).val(full.Others);
                                }
                            }
                            return select.prop("outerHTML");
                        },
                        width: "350px"
                    },
                    {
                        data: "DevelopmentalActivity",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px; width: 84%;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                            }
                            else if (data === undefined) {
                                //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px; width: 84%;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px; width: 84%;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                                $('#DevelopmentalActivity' + rowIndex).val(data);
                            }
                            return select.prop("outerHTML");
                        },
                        width: "350px"
                    },
                    {
                        data: "ActivityDeadline",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }

                            return select.prop("outerHTML");
                        },
                        width: "100px"
                    },
                    {
                        data: "Status",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data === undefined) {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'On-track') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Done') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done' selected>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Overdue') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue' selected>Overdue</option></select>");
                            }
                            else {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }

                            return select.prop("outerHTML");
                        }
                    },
                    {
                       data: "Remarks",
                       render: function (data, type, full, meta) {
                           var rowIndex = (meta.row) + 1;
                           if (data === null) {
                               data = ""
                               var select = $('<textarea class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                           }
                           else if (data === undefined) {
                               var select = $('<textarea class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                           }
                           else {
                               data = data.replace(/["]/g, "");
                               var select = $('<textarea class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                           }
                           return select.prop("outerHTML");
                       },
                       width: "300px"
                   }
                   ]
               });
}
},
error: function (xhr, err) {
    alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
    alert("responseText: " + xhr.responseText);
}
}).done(function () {
});
}

/*
----------------------------------------------------------
| This validates the desired goal weight distribution    |
| based on job level                                     |
----------------------------------------------------------
*/
function InitTblSection1Validation() {
    $jobLevel = $('#txtJobLevel').val();

    if ($jobLevel == 'SUPERVISOR') {
        $('#tdCorpGuide').text('10');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }

    if ($jobLevel == 'SUPERINTENDENT') {
        $('#tdCorpGuide').text('10');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }
    else if ($jobLevel == 'MANAGER') {
        $('#tdCorpGuide').text('10');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }
    else if ($jobLevel == 'DIRECTOR') {
        $('#tdCorpGuide').text('10');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }

    if (CLDecrypt(localStorage.getItem("pms_editablePMR")) == '1') {
        InitTblSection1(localStorage.getItem("pms_empId"));
    }
    else {
        InitTblSection1NotEditable(localStorage.getItem("pms_empId"));
    }
}

/*
---------------------------------------------------------------------------
| Initializes WSgoalWeightValidation function so that it runs on page load|
---------------------------------------------------------------------------
*/
function InitWSGoalWeightValidation(rowIndex, totalRow) {
    var weightValue;
    var progressValue;
    var corpGuide = parseInt($('#tdCorpGuide').text());
    var divGuide = parseFloat($('#tdDivGuide').val());
    var deptGuide = parseFloat($('#tdDeptGuide').val());
    var indGuide = parseFloat($('#tdIndGuide').val());
    var existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
    var existingWeightDiv = parseFloat($('#prgDiv').attr('aria-valuenow'));
    var existingWeightDept = parseFloat($('#prgDept').attr('aria-valuenow'));
    var existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
    var totalWeightedScore = 0;
    var assignedPercentage = 0;
    var section1Score = 0;

    //Initialize to 0
    $("#prgCorp").attr({
        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        "aria-valuenow": 0
    });
    $('#prgCorp').css('width', 0 + '%');
    $("#prgCorp").text('');

    $("#prgDiv").attr({
        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        "aria-valuenow": 0
    });
    $('#prgDiv').css('width', 0 + '%');
    $("#prgDiv").text('');

    $("#prgDept").attr({
        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        "aria-valuenow": 0
    });
    $('#prgDept').css('width', 0 + '%');
    $("#prgDept").text('');

    $("#prgInd").attr({
        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        "aria-valuenow": 0
    });
    $('#prgInd').css('width', 0 + '%');
    $("#prgInd").text('');

    for (i = 1; i <= totalRow; i++) {
        weightValue = parseFloat($('#GoalWeight' + i).val());

        if ($('#goalType' + i).val() == 'Corp') {
            existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
            //progressValue = parseFloat((((weightValue + existingWeightCorp) / corpGuide)) * 100);
            tweight = weightValue + existingWeightCorp;
            rweight = parseFloat(tweight).toFixed(2);

            progressValue = parseFloat((((tweight) / corpGuide)) * 100);


            // if ((existingWeightCorp + weightValue) > corpGuide) {
            if ((rweight) > corpGuide) {
                $("#prgCorp").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                    "aria-valuenow": rweight
                });
                $('#prgCorp').css('width', progressValue + '%');
                //$("#prgCorp").text(weightValue + existingWeightCorp);
                $("#prgCorp").text(rweight);
            }
            //else if ((existingWeightCorp + weightValue) == corpGuide) {
            else if ((rweight) == corpGuide) {
                $("#prgCorp").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                    "aria-valuenow": rweight
                });
                $('#prgCorp').css('width', progressValue + '%');
                // $("#prgCorp").text(weightValue + existingWeightCorp);
                $("#prgCorp").text(rweight);
            }
            else {
                $("#prgCorp").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                    "aria-valuenow": rweight
                });
                $('#prgCorp').css('width', progressValue + '%');
                //$("#prgCorp").text(weightValue + existingWeightCorp);
                $("#prgCorp").text(rweight);
            }
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
        }
        else if ($('#goalType' + i).val() == 'Div') {
            existingWeightDiv = parseFloat($('#prgDiv').attr('aria-valuenow'));
            //progressValue = parseFloat((((weightValue + existingWeightDivDept) / divDeptGuide)) * 100);
            tweight = weightValue + existingWeightDiv;
            rweight = parseFloat(tweight).toFixed(2);
            progressValue = parseFloat((tweight / divGuide) * 100);

            // if ((existingWeightDivDept + weightValue) > divDeptGuide) {
            if ((rweight) > divGuide) {
                $("#prgDiv").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                    "aria-valuenow": rweight
                });
                $('#prgDiv').css('width', progressValue + '%');
                //  $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDiv").text(rweight);
            }
            //else if ((existingWeightDivDept + weightValue) == divDeptGuide) {
            else if ((rweight) == divGuide) {
                $("#prgDiv").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                    "aria-valuenow": rweight
                });
                $('#prgDiv').css('width', progressValue + '%');
                // $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDiv").text(rweight);
            }
            else {
                $("#prgDiv").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                    "aria-valuenow": rweight
                });
                $('#prgDiv').css('width', progressValue + '%');
                //  $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDiv").text(rweight);
            }
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
            totalWeightedScore = totalWeightedScore + $weightedScore;
        }

        else if ($('#goalType' + i).val() == 'Dept') {
            existingWeightDept = parseFloat($('#prgDept').attr('aria-valuenow'));
            //progressValue = parseFloat((((weightValue + existingWeightDivDept) / divDeptGuide)) * 100);
            tweight = weightValue + existingWeightDept;
            rweight = parseFloat(tweight).toFixed(2);
            progressValue = parseFloat((tweight / deptGuide) * 100);

            // if ((existingWeightDivDept + weightValue) > divDeptGuide) {
            if ((rweight) > deptGuide) {
                $("#prgDept").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                    "aria-valuenow": rweight
                });
                $('#prgDept').css('width', progressValue + '%');
                //  $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDept").text(rweight);
            }
            //else if ((existingWeightDivDept + weightValue) == divDeptGuide) {
            else if ((rweight) == deptGuide) {
                $("#prgDept").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                    "aria-valuenow": rweight
                });
                $('#prgDept').css('width', progressValue + '%');
                // $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDept").text(rweight);
            }
            else {
                $("#prgDept").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                    "aria-valuenow": rweight
                });
                $('#prgDept').css('width', progressValue + '%');
                //  $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDept").text(rweight);
            }
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
            totalWeightedScore = totalWeightedScore + $weightedScore;
        }

        else if ($('#goalType' + i).val() == 'Ind') {
            existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
            //progressValue = parseFloat((((weightValue + existingWeightInd) / indGuide)) * 100);
            tweight = weightValue + existingWeightInd;
            rweight = parseFloat(tweight).toFixed(2);

            progressValue = parseFloat((tweight / indGuide) * 100);

            //if ((existingWeightInd + weightValue) > indGuide) {
            if ((rweight) > indGuide) {
                $("#prgInd").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                    "aria-valuenow": rweight
                });
                $('#prgInd').css('width', progressValue + '%');
                // $("#prgInd").text(weightValue + existingWeightInd);
                $("#prgInd").text(rweight);
            }
            //else if ((existingWeightInd + weightValue) == indGuide) {
            else if ((rweight) == indGuide) {
                $("#prgInd").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                    "aria-valuenow": rweight
                });
                $('#prgInd').css('width', progressValue + '%');
                // $("#prgInd").text(weightValue + existingWeightInd);
                $("#prgInd").text(rweight);
            }
            else {
                $("#prgInd").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                    "aria-valuenow": rweight
                });
                $('#prgInd').css('width', progressValue + '%');
                // $("#prgInd").text(weightValue + existingWeightInd);
                $("#prgInd").text(rweight);
            }
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
            totalWeightedScore = totalWeightedScore + $weightedScore;
        }
    }
}


function InitWSGoalWeightValidationDirector(rowIndex, totalRow) {
    var weightValue;
    var progressValue;
    var corpGuide = parseInt($('#tdCorpGuide').text());
    var divDeptGuide = parseFloat($('#tdDivDeptGuide').val());
    var indGuide = parseFloat($('#tdIndGuideDirector').val());
    var existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
    var existingWeightDivDept = parseFloat($('#prgDivDept').attr('aria-valuenow'));
    var existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
    var totalWeightedScore = 0;
    var assignedPercentage = 0;
    var section1Score = 0;

    //Initialize to 0
    $("#prgCorp").attr({
        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        "aria-valuenow": 0
    });
    $('#prgCorp').css('width', 0 + '%');
    $("#prgCorp").text('');

    $("#prgDivDept").attr({
        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        "aria-valuenow": 0
    });
    $('#prgDivDept').css('width', 0 + '%');
    $("#prgDivDept").text('');

    $("#prgInd").attr({
        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        "aria-valuenow": 0
    });
    $('#prgInd').css('width', 0 + '%');
    $("#prgInd").text('');

    for (i = 1; i <= totalRow; i++) {
        weightValue = parseFloat($('#GoalWeight' + i).val());

        if ($('#goalType' + i).val() == 'Corp') {
            existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
            //progressValue = parseFloat((((weightValue + existingWeightCorp) / corpGuide)) * 100);
            tweight = weightValue + existingWeightCorp;
            rweight = parseFloat(tweight).toFixed(2);

            progressValue = parseFloat((((tweight) / corpGuide)) * 100);


            // if ((existingWeightCorp + weightValue) > corpGuide) {
            if ((rweight) > corpGuide) {
                $("#prgCorp").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                    "aria-valuenow": rweight
                });
                $('#prgCorp').css('width', progressValue + '%');
                //$("#prgCorp").text(weightValue + existingWeightCorp);
                $("#prgCorp").text(rweight);
            }
            //else if ((existingWeightCorp + weightValue) == corpGuide) {
            else if ((rweight) == corpGuide) {
                $("#prgCorp").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                    "aria-valuenow": rweight
                });
                $('#prgCorp').css('width', progressValue + '%');
                // $("#prgCorp").text(weightValue + existingWeightCorp);
                $("#prgCorp").text(rweight);
            }
            else {
                $("#prgCorp").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                    "aria-valuenow": rweight
                });
                $('#prgCorp').css('width', progressValue + '%');
                //$("#prgCorp").text(weightValue + existingWeightCorp);
                $("#prgCorp").text(rweight);
            }
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
        }
        else if ($('#goalType' + i).val() == 'DivDept') {
            existingWeightDivDept = parseFloat($('#prgDivDept').attr('aria-valuenow'));
            //progressValue = parseFloat((((weightValue + existingWeightDivDept) / divDeptGuide)) * 100);
            tweight = weightValue + existingWeightDivDept;
            rweight = parseFloat(tweight).toFixed(2);
            progressValue = parseFloat((tweight / divDeptGuide) * 100);

            // if ((existingWeightDivDept + weightValue) > divDeptGuide) {
            if ((rweight) > divDeptGuide) {
                $("#prgDivDept").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                    "aria-valuenow": rweight
                });
                $('#prgDivDept').css('width', progressValue + '%');
                //  $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDivDept").text(rweight);
            }
            //else if ((existingWeightDivDept + weightValue) == divDeptGuide) {
            else if ((rweight) == divDeptGuide) {
                $("#prgDivDept").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                    "aria-valuenow": rweight
                });
                $('#prgDivDept').css('width', progressValue + '%');
                // $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDivDept").text(rweight);
            }
            else {
                $("#prgDivDept").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                    "aria-valuenow": rweight
                });
                $('#prgDivDept').css('width', progressValue + '%');
                //  $("#prgDivDept").text(weightValue + existingWeightDivDept);
                $("#prgDivDept").text(rweight);
            }
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
            totalWeightedScore = totalWeightedScore + $weightedScore;
        }

        else if ($('#goalType' + i).val() == 'Ind') {
            existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
            //progressValue = parseFloat((((weightValue + existingWeightInd) / indGuide)) * 100);
            tweight = weightValue + existingWeightInd;
            rweight = parseFloat(tweight).toFixed(2);

            progressValue = parseFloat((tweight / indGuide) * 100);

            //if ((existingWeightInd + weightValue) > indGuide) {
            if ((rweight) > indGuide) {
                $("#prgInd").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                    "aria-valuenow": rweight
                });
                $('#prgInd').css('width', progressValue + '%');
                // $("#prgInd").text(weightValue + existingWeightInd);
                $("#prgInd").text(rweight);
            }
            //else if ((existingWeightInd + weightValue) == indGuide) {
            else if ((rweight) == indGuide) {
                $("#prgInd").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                    "aria-valuenow": rweight
                });
                $('#prgInd').css('width', progressValue + '%');
                // $("#prgInd").text(weightValue + existingWeightInd);
                $("#prgInd").text(rweight);
            }
            else {
                $("#prgInd").attr({
                    "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                    "aria-valuenow": rweight
                });
                $('#prgInd').css('width', progressValue + '%');
                // $("#prgInd").text(weightValue + existingWeightInd);
                $("#prgInd").text(rweight);
            }
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
            totalWeightedScore = totalWeightedScore + $weightedScore;
        }
    }
}

/*
----------------------------------------------------------
| This function initializes goal weight input textbox    |
| that on blur(when user removes focus on textbox) it    |
| validates the goal distribution & score                |
----------------------------------------------------------
*/
function WSGoalWeightValidation(rowIndex, totalRow) {
    $("#GoalWeight" + rowIndex).on('blur', function () {
        var weightValue;
        var progressValue;
        //var corpGuide = parseInt($('#tdCorpGuide').text());
        var corpGuide = 0;
        var divGuide = parseFloat($('#tdDivGuide').val());
        var deptGuide = parseFloat($('#tdDeptGuide').val());
        var indGuide = parseFloat($('#tdIndGuide').val());
        var existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
        var existingWeightDiv = parseFloat($('#prgDiv').attr('aria-valuenow'));
        var existingWeightDept = parseFloat($('#prgDept').attr('aria-valuenow'));
        var existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
        var totalWeightedScore = 0;
        var assignedPercentage = 0;
        var section1Score = 0;
        var tweight;
        var rweight;

        //Initialize to 0
        $("#prgCorp").attr({
            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
            "aria-valuenow": 0
        });
        $('#prgCorp').css('width', 0 + '%');
        $("#prgCorp").text('');

        $("#prgDivDept").attr({
            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
            "aria-valuenow": 0
        });
        $('#prgDivDept').css('width', 0 + '%');
        $("#prgDivDept").text('');

        $("#prgInd").attr({
            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
            "aria-valuenow": 0
        });
        $('#prgInd').css('width', 0 + '%');
        $("#prgInd").text('');

        for (i = 1; i <= totalRow; i++) {
            weightValue = parseFloat($('#GoalWeight' + i).val());

            if ($('#goalType' + i).val() == 'Corp') {
                existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));

                tweight = weightValue + existingWeightCorp;
                rweight = parseFloat(tweight).toFixed(2);

                progressValue = parseFloat((((tweight) / corpGuide)) * 100);

                if ((rweight) > corpGuide) {
                    $("#prgCorp").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": rweight
                    });
                    $('#prgCorp').css('width', progressValue + '%');
                    $("#prgCorp").text(rweight);
                }
                else if ((rweight) == corpGuide) {
                    $("#prgCorp").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                        "aria-valuenow": rweight
                    });
                    $('#prgCorp').css('width', progressValue + '%');
                    $("#prgCorp").text(rweight);
                }
                else {
                    $("#prgCorp").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                        "aria-valuenow": rweight
                    });
                    $('#prgCorp').css('width', progressValue + '%');
                    $("#prgCorp").text(rweight);
                }
            }
            else if ($('#goalType' + i).val() == 'Div') {
                existingWeightDiv = parseFloat($('#prgDiv').attr('aria-valuenow'));

                tweight = weightValue + existingWeightDiv;
                rweight = parseFloat(tweight).toFixed(2);

                progressValue = parseFloat((tweight / divGuide) * 100);

                if ((rweight) > divGuide) {
                    $("#prgDiv").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": rweight
                    });
                    $('#prgDiv').css('width', progressValue + '%');
                    $("#prgDiv").text(rweight);
                }
                else if ((rweight) == divGuide) {
                    $("#prgDiv").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                        "aria-valuenow": rweight
                    });
                    $('#prgDiv').css('width', progressValue + '%');
                    $("#prgDiv").text(rweight);
                }
                else {
                    $("#prgDiv").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                        "aria-valuenow": rweight
                    });
                    $('#prgDiv').css('width', progressValue + '%');
                    $("#prgDiv").text(rweight);
                }
            }
            else if ($('#goalType' + i).val() == 'Dept') {
                existingWeightDept = parseFloat($('#prgDept').attr('aria-valuenow'));

                tweight = weightValue + existingWeightDept;
                rweight = parseFloat(tweight).toFixed(2);

                progressValue = parseFloat((tweight / deptGuide) * 100);

                if ((rweight) > deptGuide) {
                    $("#prgDept").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": rweight
                    });
                    $('#prgDept').css('width', progressValue + '%');
                    $("#prgDept").text(rweight);
                }
                else if ((rweight) == deptGuide) {
                    $("#prgDept").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                        "aria-valuenow": rweight
                    });
                    $('#prgDept').css('width', progressValue + '%');
                    $("#prgDept").text(rweight);
                }
                else {
                    $("#prgDept").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                        "aria-valuenow": rweight
                    });
                    $('#prgDept').css('width', progressValue + '%');
                    $("#prgDept").text(rweight);
                }
            }
            else if ($('#goalType' + i).val() == 'Ind') {
                existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));

                tweight = weightValue + existingWeightInd;
                rweight = parseFloat(tweight).toFixed(2);

                progressValue = parseFloat((tweight / indGuide) * 100);

                if ((rweight) > indGuide) {
                    $("#prgInd").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": rweight
                    });
                    $('#prgInd').css('width', progressValue + '%');
                    $("#prgInd").text(rweight);
                }
                else if ((rweight) == indGuide) {
                    $("#prgInd").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                        "aria-valuenow": rweight
                    });
                    $('#prgInd').css('width', progressValue + '%');
                    $("#prgInd").text(rweight);
                }
                else {
                    $("#prgInd").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                        "aria-valuenow": rweight
                    });
                    $('#prgInd').css('width', progressValue + '%');
                    $("#prgInd").text(rweight);
                }
            }
        }
    });
}

function GetCoreLeadership(EvalYear, EmpId, rowCount, Data) {

    var myformdata = JSON.stringify({ EvalYear: EvalYear, EmpId: EmpId });

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetCoreLeadership",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: myformdata,
        async: false,
        success: function (data) {
            var mydata = JSON.parse(data.d);
            var htmlString = '';

            $.each(mydata.data, function (index, item) {
                /*htmlString += '<option value="' + item["CompetencyName"] + '">' + item["CompetencyName"] + '</option>';*/
                $('<option>').val(item["CompetencyName"]).text(item["CompetencyName"]).appendTo('#CompetencyFunctional' + rowCount);
            });
            $('<option>').val('Others').text('Others').appendTo('#CompetencyFunctional' + rowCount);
            //$('#idpCompFunc' + x).html('');
            //$('#idpCompFunc' + x).selectpicker('refresh');

            //$('#idpCompFunc' + x).append(htmlString);
            //$('#idpCompFunc' + x).selectpicker('refresh');

            if (Data != "") {
                $('#CompetencyFunctional' + rowCount).val(Data);
            }

            var optionValues = [];
            $('#CompetencyFunctional' + rowCount + ' option').each(function () {
                if ($.inArray(this.value, optionValues) > -1) {
                    $(this).remove()
                } else {
                    optionValues.push(this.value);
                }
            });
        }, error: function (request, status, error) {
            //showToastMessage(request.responseText);
        },

    });
}

function GetDistByJobLvl(jobLvl) {

    var myformdata = JSON.stringify({ jobLvl: jobLvl });

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetDistByJobLvl",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: myformdata,
        async: false,
        success: function (data) {
            var mydata = JSON.parse(data.d);
            var htmlString = '';

            $.each(mydata.data, function (index, item) {
                if (item['dist_job'] == 'SUPERVISOR') {
                    if (item['dist_code'] == 'Div') {
                        $('#tdDivGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Dept') {
                        $('#tdDeptGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Ind') {
                        $('#tdIndGuide').val(item['dist_points'])
                    }
                } else if (item['dist_job'] == 'SUPERINTENDENT') {
                    if (item['dist_code'] == 'Div') {
                        $('#tdDivGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Dept') {
                        $('#tdDeptGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Ind') {
                        $('#tdIndGuide').val(item['dist_points'])
                    }
                } else if (item['dist_job'] == 'MANAGER') {
                    if (item['dist_code'] == 'Div') {
                        $('#tdDivGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Dept') {
                        $('#tdDeptGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Ind') {
                        $('#tdIndGuide').val(item['dist_points'])
                    }
                } else if (item['dist_job'] == 'DIRECTOR') {
                    if (item['dist_code'] == 'DivDept') {
                        $('#tdDivDeptGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Ind') {
                        $('#tdIndGuideDirector').val(item['dist_points'])
                    }
                } else {
                    if (item['dist_code'] == 'Div') {
                        $('#tdDivGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Dept') {
                        $('#tdDeptGuide').val(item['dist_points'])
                    } else if (item['dist_code'] == 'Ind') {
                        $('#tdIndGuide').val(item['dist_points'])
                    }
                }
            });

            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            if (jobLvl == 'DIRECTOR') {
                InitWSGoalWeightValidationDirector(1, rowCountGoals);
            } else {
                InitWSGoalWeightValidation(1, rowCountGoals);
            }
        }, error: function (request, status, error) {
            //showToastMessage(request.responseText);
        },

    });
}

/*
----------------------------------------------------------
| This function initializes goal type combo box          |
| that on blur(when user removes focus on textbox) it    |
| validates the goal distribution & calculates score     |
----------------------------------------------------------
*/
function WSGoalTypeValidation(rowIndex, totalRow) {
    $("#goalType" + rowIndex).on('change', function () {
        if ($('#SelfRate' + rowIndex).val() > 5 || $('#SelfRate' + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $('#SelfRate' + rowIndex).val(0)
        }
        else {
            var weightValue;
            var progressValue;
            var corpGuide = parseFloat($('#tdCorpGuide').val());
            var divDeptGuide = parseFloat($('#tdDivDeptGuide').val());
            var indGuide = parseFloat($('#tdIndGuide').val());
            var existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
            var existingWeightDivDept = parseFloat($('#prgDivDept').attr('aria-valuenow'));
            var existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
            var totalWeightedScore = 0;
            var assignedPercentage = 0;
            var section1Score = 0;

            //Initialize to 0
            $("#prgCorp").attr({
                "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                "aria-valuenow": 0
            });
            $('#prgCorp').css('width', 0 + '%');
            $("#prgCorp").text('');

            $("#prgDivDept").attr({
                "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                "aria-valuenow": 0
            });
            $('#prgDivDept').css('width', 0 + '%');
            $("#prgDivDept").text('');

            $("#prgInd").attr({
                "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                "aria-valuenow": 0
            });
            $('#prgInd').css('width', 0 + '%');
            $("#prgInd").text('');

            for (i = 1; i <= totalRow; i++) {
                weightValue = parseFloat($('#GoalWeight' + i).val());

                if ($('#goalType' + i).val() == 'Corp') {
                    existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
                    progressValue = parseFloat((((weightValue + existingWeightCorp) / corpGuide)) * 100);

                    if ((existingWeightCorp + weightValue) > corpGuide) {
                        $("#prgCorp").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                            "aria-valuenow": weightValue + existingWeightCorp
                        });
                        $('#prgCorp').css('width', progressValue + '%');
                        $("#prgCorp").text(weightValue + existingWeightCorp);
                    }
                    else if ((existingWeightCorp + weightValue) == corpGuide) {
                        $("#prgCorp").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                            "aria-valuenow": weightValue + existingWeightCorp
                        });
                        $('#prgCorp').css('width', progressValue + '%');
                        $("#prgCorp").text(weightValue + existingWeightCorp);
                    }
                    else {
                        $("#prgCorp").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                            "aria-valuenow": weightValue + existingWeightCorp
                        });
                        $('#prgCorp').css('width', progressValue + '%');
                        $("#prgCorp").text(weightValue + existingWeightCorp);
                    }
                }
                else if ($('#goalType' + i).val() == 'DivDept') {
                    existingWeightDivDept = parseFloat($('#prgDivDept').attr('aria-valuenow'));
                    progressValue = parseFloat((((weightValue + existingWeightDivDept) / divDeptGuide)) * 100);

                    if ((existingWeightDivDept + weightValue) > divDeptGuide) {
                        $("#prgDivDept").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                            "aria-valuenow": weightValue + existingWeightDivDept
                        });
                        $('#prgDivDept').css('width', progressValue + '%');
                        $("#prgDivDept").text(weightValue + existingWeightDivDept);
                    }
                    else if ((existingWeightDivDept + weightValue) == divDeptGuide) {
                        $("#prgDivDept").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                            "aria-valuenow": weightValue + existingWeightDivDept
                        });
                        $('#prgDivDept').css('width', progressValue + '%');
                        $("#prgDivDept").text(weightValue + existingWeightDivDept);
                    }
                    else {
                        $("#prgDivDept").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                            "aria-valuenow": weightValue + existingWeightDivDept
                        });
                        $('#prgDivDept').css('width', progressValue + '%');
                        $("#prgDivDept").text(weightValue + existingWeightDivDept);
                    }
                }

                else if ($('#goalType' + i).val() == 'Ind') {
                    existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
                    progressValue = parseFloat((((weightValue + existingWeightInd) / indGuide)) * 100);

                    if ((existingWeightInd + weightValue) > indGuide) {
                        $("#prgInd").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                            "aria-valuenow": weightValue + existingWeightInd
                        });
                        $('#prgInd').css('width', progressValue + '%');
                        $("#prgInd").text(weightValue + existingWeightInd);
                    }
                    else if ((existingWeightInd + weightValue) == indGuide) {
                        $("#prgInd").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                            "aria-valuenow": weightValue + existingWeightInd
                        });
                        $('#prgInd').css('width', progressValue + '%');
                        $("#prgInd").text(weightValue + existingWeightInd);
                    }
                    else {
                        $("#prgInd").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                            "aria-valuenow": weightValue + existingWeightInd
                        });
                        $('#prgInd').css('width', progressValue + '%');
                        $("#prgInd").text(weightValue + existingWeightInd);
                    }
                }
                $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
                $('#WeightedScore' + i).val($weightedScore.toFixed(2));
                totalWeightedScore = totalWeightedScore + $weightedScore;
            }

            $('#tdSec1WeighTotal').text(totalWeightedScore.toFixed(2));
            assignedPercentage = parseFloat($('#tdAssigned').text()) / 100;

            section1Score = totalWeightedScore * assignedPercentage;
            $('#tdSection1Score').text(section1Score.toFixed(2));

            $('#tdGoalScore').text(totalWeightedScore.toFixed(2));
            $('#tdGoalWeightedScore').text(section1Score.toFixed(2));
        }

        $section1 = parseFloat($('#tdGoalWeightedScore').text());
        $section2 = parseFloat($('#tdCVWeightedScore').text());
        $section3 = parseFloat($('#tdLWeightedScore').text());
        $overallScore = $section1 + $section2 + $section3;
        $('#overallScore').val($overallScore.toFixed(2));

        if ($overallScore == 5) {
            $('#overallQualitativeRating').val('OUTSTANDING');
        }
        else if ($overallScore >= 4) {
            $('#overallQualitativeRating').val('EXCEEDS MOST');
        }
        else if ($overallScore >= 3) {
            $('#overallQualitativeRating').val('MEETS ALL');
        }
        else if ($overallScore >= 2) {
            $('#overallQualitativeRating').val('MEETING MOST');
        }
        else {
            $('#overallQualitativeRating').val('NEEDS IMPROVEMENT');
        }
    });
}


/*
-----------------------------------------------------------------------
| This functions delete a goal                                        |
| Uses ajax                                                           |
| Reference: https://jquery.com/                                      |
|            http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function DeleteGoal(empId, lineNumber){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteGoalIdp",
        data: JSON.stringify({ empId: empId, lineNumber: lineNumber}),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1" || myData == "2") {
                var table = $('#tblSection1').DataTable();
                var info = table.page.info();
                var rowCount = info.recordsTotal;

                if (rowCount > 1) {
                    table.rows(rowCount - 1).remove().draw();
                }
            }
            else{
                alert('Failure in deleting goal');
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
        $jobLevel = $('#txtJobLevel').val();
        if ($jobLevel == 'DIRECTOR') {
            InitWSGoalWeightValidationDirector(1, lineNumber);
        } else {
            InitWSGoalWeightValidation(1, lineNumber);
        }
    });
}

/*
-----------------------------------------------------------------------
| This functions delete an idp                                        |
| Uses ajax                                                           |
| Reference: https://jquery.com/                                      |
|            http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function DeleteIDP(empId, lineNumber){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteGoalIdp",
        data: JSON.stringify({ empId: empId, lineNumber: lineNumber}),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1" || myData == "2") {
                var table = $('#tblSection4').DataTable();
                var info = table.page.info();
                var rowCount = info.recordsTotal;

                if (rowCount > 1) {
                    table.rows(rowCount - 1).remove().draw();
                }
                else{
                    alert('Failure in deleting IDP');
                }
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });
}

/*
---------------------------------------------------------------------------------------------
| This functions saves goals per row                                                        |
| Uses ajax                                                                                 |
| Reference: http://api.jquery.com/jquery.ajax/                                             |
|            https://jquery.com/                                                            |
--- ------------------------------------------------------------------------------------------
*/ 
function SaveGoals(empId, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, goalResult, compDate, goalWeight, goalStatus, goalRemarks, i, rowCount) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveGoalsMY",
        async: false,
        data: JSON.stringify({ empID: CLDecrypt(empId), lineNumber: lineNumber, jobLevel: CLDecrypt(jobLevel), goalType: goalType, goalDesc: goalDesc, goalMeasure: goalMeasure, goalResult: goalResult, compDate: compDate, goalWeight: goalWeight, goalStatus: goalStatus, goalRemarks: goalRemarks }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                resp = 0;
            }
            else {
                resp = 1;
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });

    return resp;
}

/*
---------------------------------------------------------------------------------------------
| This functions saves IDP per row                                                          |
| Uses ajax                                                                                 |
| Reference: http://api.jquery.com/jquery.ajax/                                             |
|            https://jquery.com/                                                            |
---------------------------------------------------------------------------------------------
*/
function SaveIDP(empId, lineNumber, jobLevel, PerformanceExpectation, CompetencyFunctional, DevelopmentalActivity, ActivityDeadline, goalStatus, goalRemarks) {
    var resp;
    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/SaveIDPMY",
        data: JSON.stringify({ empID: CLDecrypt(empId), lineNumber: lineNumber, jobLevel: CLDecrypt(jobLevel), goalDesc: PerformanceExpectation, goalMeasure: CompetencyFunctional, goalResult: DevelopmentalActivity, compDate: ActivityDeadline, goalStatus: goalStatus, goalRemarks: goalRemarks }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                resp = 0;
            }
            else {
                resp = 1;
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });

    return resp;
}

/*
----------------------------------------------------------
| This function sends email                              |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function sendMail(mailTo, mailCc, mailBody, mailSubject, mailParam) {
    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/msgsend",
        data: JSON.stringify({ tomail: mailTo, ccmail: mailCc, body: mailBody, subject: mailSubject }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == '1') {
                $('#emailModal').modal('hide');
            } else {
                swal({
                    type: 'error',
                    text: 'There was an error in sending PMS, please try again.'
                });
                $('#emailModal').modal('hide');
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
----------------------------------------------------------
| This function gets the 1st line manager's ad           |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function GetLineManagerAd() {
    var IDLineManager = $('#txtIdLineManager1').val();
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        data: JSON.stringify({ empId: IDLineManager }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                $('#txtAdLineManager1').val(myData.data[0]["ADAccount"]);
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
----------------------------------------------------------
| This function gets the 2nd line manager's ad           |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function GetLineManager2Ad() {
    var IDLineManager2 = $('#txtIdLineManager2').val();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        data: JSON.stringify({ empId: IDLineManager2 }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                $('#txtAdLineManager2').val(myData.data[0]["ADAccount"]);
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
----------------------------------------------------------
| This function updates the pmr status                   |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function UpdatePMSStatus(empId, pmsStatus) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdatePMRStatus",
        async: false,
        data: JSON.stringify({ empId: CLDecrypt(empId), pmsStatus: pmsStatus }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
            }
            else {
                alert("Error occured in updating PMR status");
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    }).done(function () {
        swal({
            text: 'PMR has been successfully sent!',
            type: 'success',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'Ok'
        }).then(function () {
            $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
            $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
            $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
            $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
            $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");

            $('#pmrHeader').show();
            $('#divGoals').hide();
            $('#divCompetencies').hide();
            $('#divIdp').hide();

            InitHeader(localStorage.getItem("pms_username"));
        });
    });
}

/*
-----------------------------------------------------------
| This function updates the pmr status for just saving pmr|
| Uses ajax                                               |
| Reference: http://api.jquery.com/jquery.ajax/           |
-----------------------------------------------------------
*/
function UpdatePMSStatusNoMail(empId, pmsStatus) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdatePMRStatus",
        async: false,
        data: JSON.stringify({ empId: CLDecrypt(empId), pmsStatus: pmsStatus }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                InitHeader(localStorage.getItem("pms_username"));
            }
            else {
                alert("Error occured in updating PMR status");
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
----------------------------------------------------------
| This function saves pmr                                |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function SavePMS() {
    $prgCorp = parseInt($('#prgCorp').attr('aria-valuenow'));
    $prgDivDept = parseInt($('#prgDivDept').attr('aria-valuenow'));
    $prgInd = parseInt($('#prgInd').attr('aria-valuenow'));

    $corpGuide = parseFloat($('#tdCorpGuide').text());
    $divdeptGuide = parseFloat($('#tdDivDeptGuide').text());
    $indGuide = parseFloat($('#tdIndGuide').text());

    var tableGoals = $('#tblSection1').DataTable();
    var tableIDP = $('#tblSection4').DataTable();
    var tableCV = $('#tblSection2').DataTable();
    var tableL = $('#tblSection22').DataTable();

    var infoGoals = tableGoals.page.info();
    var infoIDP = tableIDP.page.info();

    var rowCountGoals = infoGoals.recordsTotal;
    var rowCountIDP = infoIDP.recordsTotal;

    var errorGoals = 0;
    var errorIDP = 0;

    $empId = localStorage.getItem("pms_empId");
    //$empId = $("#txtEmpId").text();
    $jobLevel = localStorage.getItem("pms_jobLevel");

    idpcheck1 = $('#PerformanceExpectation1').val();
    idpcheck2 = $('#CompetencyFunctional1').val();
    idpcheck3 = $('#DevelopmentalActivity1').val();
    idpcheck4 = $('#ActivityDeadline1').val();

    var jsonstr = '';
    var JsonGoals = {};
    var strtbl = '';
    tableGoals.rows().every(function (rowIdx, tableLoop, rowLoop) {
        JsonGoals["EmpID"] = CLDecrypt($empId);
        JsonGoals["LineNumber"] = 5000 + parseInt(rowIdx + 1);
        JsonGoals["goalType"] = ($('#goalType' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#goalType' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalDesc"] = ($('#GoalDesc' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalDesc' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalMeasure"] = '';
        JsonGoals["GoalResult"] = '';
        JsonGoals["GoalStatus"] = ($('#goalStatus' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#goalStatus' + parseInt(rowIdx + 1)).val();;
        JsonGoals["GoalRemarks"] = ($('#goalRemarks' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#goalRemarks' + parseInt(rowIdx + 1)).val();
        JsonGoals["CompDate"] = ($('#CompDate' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompDate' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalWeight"] = ($('#GoalWeight' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#GoalWeight' + parseInt(rowIdx + 1)).val() / 100;
        JsonGoals["SelfRate"] = 0;
        JsonGoals["MgrRate"] = 0;
        JsonGoals["GoalMeasure1"] = ($('#GoalMeasure1-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure1-' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalMeasure2"] = ($('#GoalMeasure2-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure2-' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalMeasure3"] = ($('#GoalMeasure3-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure3-' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalMeasure4"] = ($('#GoalMeasure4-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure4-' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalMeasure5"] = ($('#GoalMeasure5-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure5-' + parseInt(rowIdx + 1)).val();
        JsonGoals["Others"] = '';
        strtbl += JSON.stringify(JsonGoals) + ',';
        jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';
    });
    var resultEle = document.getElementById("json-result");
    resultEle.value = jsonstr;
    errorGoals = SaveGoalsJSON(resultEle.value);
    resultEle.style.display = 'none';


    var checkOthers = '';
    tableIDP.rows().every(function (rowIdx, tableLoop, rowLoop) {
        checkOthers = $('#CompentencyOthers' + parseInt(rowIdx + 1)).val();
        JsonGoals["EmpID"] = CLDecrypt($empId);
        JsonGoals["LineNumber"] = 4000 + parseInt(rowIdx + 1);
        JsonGoals["goalType"] = 'IDP';
        JsonGoals["GoalDesc"] = ($('#PerformanceExpectation' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#PerformanceExpectation' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalMeasure"] = ($('#CompetencyFunctional' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompetencyFunctional' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalResult"] = ($('#DevelopmentalActivity' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#DevelopmentalActivity' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalStatus"] = ($('#idpStatus' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#idpStatus' + parseInt(rowIdx + 1)).val();;
        JsonGoals["GoalRemarks"] = ($('#idpRemarks' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#idpRemarks' + parseInt(rowIdx + 1)).val();
        JsonGoals["CompDate"] = ($('#ActivityDeadline' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#ActivityDeadline' + parseInt(rowIdx + 1)).val();
        JsonGoals["GoalWeight"] = 0;
        JsonGoals["SelfRate"] = 0;
        JsonGoals["MgrRate"] = 0;
        JsonGoals["GoalMeasure1"] = '';
        JsonGoals["GoalMeasure2"] = '';
        JsonGoals["GoalMeasure3"] = '';
        JsonGoals["GoalMeasure4"] = '';
        JsonGoals["GoalMeasure5"] = '';
        if (checkOthers == undefined || checkOthers == '') {
            JsonGoals["Others"] = '';
        } else {
            JsonGoals["Others"] = ($('#CompentencyOthers' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompentencyOthers' + parseInt(rowIdx + 1)).val();
        }
        strtbl += JSON.stringify(JsonGoals) + ',';
        jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';
    });
    var resultEle = document.getElementById("json-result");
    resultEle.value = jsonstr;
    errorIDP = SaveGoalsJSON(resultEle.value);
    resultEle.style.display = 'none';

    if (errorGoals == 0 && errorIDP == 0) {
        swal({
            type: "success",
            text: "Goals and IDP have been successfully saved."
        });
        UpdatePMSStatusNoMail($empId, 'Saved');
        AddTrail('Saved PMR', localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
    }
    else {
        swal({
            type: "error",
            text: "Goals and IDP are not saved properly. Please click save button again."
        });
    }

   // if (($prgCorp == $corpGuide && $prgDivDept == $divdeptGuide && $prgInd == $indGuide) && (idpcheck1 != '' && idpcheck2 != '' && idpcheck3 != '' && idpcheck4 != '')) {
        //for (i = 1; i <= rowCountGoals; i++) {
        //    if (errorGoals == 0) {
        //        $lineNumber = i + 5000;
        //        $goalType = $('#goalType' + i).val();
        //        $goalDesc = $('#GoalDesc' + i).val();
        //        $goalMeasure = $('#GoalMeasure' + i).val();
        //        $compDate = $('#CompDate' + i).val();
        //        $goalWeight = $('#GoalWeight' + i).val() / 100;
        //        $goalStatus = $('#goalStatus' + i).val();
        //        $goalRemarks = $('#goalRemarks' + i).val();

        //        if ($goalType != 'None') {
        //            errorGoals = SaveGoals($empId, $lineNumber, $jobLevel, $goalType, $goalDesc, $goalMeasure, '', $compDate, $goalWeight, $goalStatus, $goalRemarks, i, rowCountGoals);
        //        }
        //    }
        //    else {
        //        errorGoals = 1;
        //        break;
        //    }
        //}

        //for (i = 1; i <= rowCountIDP; i++) {
        //    if (errorIDP == 0) {
        //        $lineNumber = i + 4000;
        //        $PerformanceExpectation = $('#PerformanceExpectation' + i).val();
        //        $CompetencyFunctional = $('#CompetencyFunctional' + i).val();
        //        $DevelopmentalActivity = $('#DevelopmentalActivity' + i).val();
        //        $ActivityDeadline = $('#ActivityDeadline' + i).val();
        //        $idpStatus = $('#idpStatus' + i).val();
        //        $idpRemarks = $('#idpRemarks' + i).val();

        //        errorIDP = SaveIDP($empId, $lineNumber, $jobLevel, $PerformanceExpectation, $CompetencyFunctional, $DevelopmentalActivity, $ActivityDeadline, $idpStatus, $idpRemarks);
        //    }
        //    else {
        //        errorIDP = 1;
        //        break;
        //    }
        //}

    //    if (errorGoals == 0 && errorIDP == 0) {
    //        UpdatePMSStatusNoMail($empId, 'Saved');
    //        AddTrail('Saved PMR', localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));

    //        swal({
    //            type: "success",
    //            text: "Goals and IDP have been successfully saved."
    //        });
    //    }
    //    else {
    //        swal({
    //            type: "error",
    //            text: "Goals and IDP are not saved properly. Please click save button again."
    //        });
    //    }
    //}
    //else {
    //    swal({
    //        type: "error",
    //        text: "Please check goal weight distribution or put atleast one individual development plan"
    //    });
    //}
}

function SaveGoalsJSON(JsonStr) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveGoalsJSON",
        async: false,
        data: JSON.stringify({ JsonStr: JsonStr }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                resp = 0;
            }
            else {
                resp = 1;
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });

    return resp;
}

/*
----------------------------------------------------------
| This function auto saves pmr when sending pmr          |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function AutoSavePMS(empId, pmsStatus, mailTo, mailCcArray, mailBody, mailSubject) {

    $prgCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
    $prgDivDept = parseFloat($('#prgDivDept').attr('aria-valuenow'));
    $prgDiv = parseFloat($('#prgDiv').attr('aria-valuenow'));
    $prgDept = parseFloat($('#prgDept').attr('aria-valuenow'));
    $prgInd = parseFloat($('#prgInd').attr('aria-valuenow'));
    $checkGuide = '';

    //$corpGuide = parseInt($('#tdCorpGuide').text());
    $corpGuide = 0;
    $divdeptGuide = parseInt($('#tdDivDeptGuide').text());
    $divGuide = parseFloat($('#tdDivGuide').val());
    $deptGuide = parseFloat($('#tdDeptGuide').val());
    $indGuide = parseFloat($('#tdIndGuide').val());

    var tableGoals = $('#tblSection1').DataTable();
    var tableIDP = $('#tblSection4').DataTable();

    var infoGoals = tableGoals.page.info();
    var infoIDP = tableIDP.page.info();

    var rowCountGoals = infoGoals.recordsTotal;
    var rowCountIDP = infoIDP.recordsTotal;

    var errorGoals = 0;
    var errorIDP = 0;

    $empId = CLDecrypt(localStorage.getItem("pms_empId"));
    $jobLevel = CLDecrypt(localStorage.getItem("pms_jobLevel"));

    idpcheck1 = $('#PerformanceExpectation1').val();
    idpcheck2 = $('#CompetencyFunctional1').val();
    idpcheck3 = $('#DevelopmentalActivity1').val();
    idpcheck4 = $('#ActivityDeadline1').val();

    if ($jobLevel == 'DIRECTOR') {
        if ($prgDivDept == $divdeptGuide) {
            $checkGuide = 'success'
        } else {
            $checkGuide = 'fail'
        }
    } else {
        if ($prgDiv == $divGuide && $prgDept == $deptGuide) {
            $checkGuide = 'success'
        } else {
            $checkGuide = 'fail'
        }
    }

    //if (($prgCorp == $corpGuide && $prgDivDept == $divdeptGuide && $prgInd == $indGuide) && (idpcheck1 != '' && idpcheck2 != '' && idpcheck3 != '' && idpcheck4 != '')) {
    if (($checkGuide == 'success' && $prgInd == $indGuide) && (idpcheck1 != '' && idpcheck2 != '' && idpcheck3 != '' && idpcheck4 != '')) {
        //for (i = 1; i <= rowCountGoals; i++) {
        //    if (errorGoals == 0) {
        //        $lineNumber = i + 5000;
        //        $goalType = $('#goalType' + i).val();
        //        $goalDesc = $('#GoalDesc' + i).val();
        //        $goalMeasure = $('#GoalMeasure' + i).val();
        //        $goalResult = $('#GoalResult' + i).val();
        //        $compDate = $('#CompDate' + i).val();
        //        $goalWeight = $('#GoalWeight' + i).val() / 100;

        //        if ($goalType != 'None') {
        //            errorGoals = SaveGoals($empId, $lineNumber, $jobLevel, $goalType, $goalDesc, $goalMeasure, $compDate, $goalWeight, i, rowCountGoals);
        //        }
        //    }
        //    else {
        //        errorGoals = 1;
        //        break;
        //    }
        //}

        if (errorGoals == 0) {
            var jsonstr = '';
            var JsonGoals = {};
            var strtbl = '';
            tableGoals.rows().every(function (rowIdx, tableLoop, rowLoop) {
                JsonGoals["EmpID"] = $empId;
                JsonGoals["LineNumber"] = 5000 + parseInt(rowIdx + 1);
                JsonGoals["goalType"] = ($('#goalType' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#goalType' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalDesc"] = ($('#GoalDesc' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalDesc' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure"] = '';
                JsonGoals["GoalResult"] = '';
                JsonGoals["GoalStatus"] = ($('#goalStatus' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#goalStatus' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalRemarks"] = ($('#goalRemarks' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#goalRemarks' + parseInt(rowIdx + 1)).val();
                JsonGoals["CompDate"] = ($('#CompDate' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompDate' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalWeight"] = ($('#GoalWeight' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#GoalWeight' + parseInt(rowIdx + 1)).val() / 100;
                JsonGoals["SelfRate"] = 0;
                JsonGoals["MgrRate"] = 0;
                JsonGoals["GoalMeasure1"] = ($('#GoalMeasure1-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure1-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure2"] = ($('#GoalMeasure2-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure2-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure3"] = ($('#GoalMeasure3-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure3-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure4"] = ($('#GoalMeasure4-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure4-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure5"] = ($('#GoalMeasure5-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure5-' + parseInt(rowIdx + 1)).val();
                JsonGoals["Others"] = '';
                strtbl += JSON.stringify(JsonGoals) + ',';
                jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';
            });
            var resultEle = document.getElementById("json-result");
            resultEle.value = jsonstr;
            errorGoals = SaveGoalsJSON(resultEle.value);
            resultEle.style.display = 'none';
        }
        else {
            errorGoals = 1;
        }

        //for (i = 1; i <= rowCountIDP; i++) {
        //    if (errorIDP == 0) {
        //        $lineNumber = i + 4000;
        //        $PerformanceExpectation = $('#PerformanceExpectation' + i).val();
        //        $CompetencyFunctional = $('#CompetencyFunctional' + i).val();
        //        $DevelopmentalActivity = $('#DevelopmentalActivity' + i).val();
        //        $ActivityDeadline = $('#ActivityDeadline' + i).val();

        //        errorIDP = SaveIDP($empId, $lineNumber, $jobLevel, $PerformanceExpectation, $CompetencyFunctional, $DevelopmentalActivity, $ActivityDeadline);
        //    }
        //    else {
        //        errorIDP = 1;
        //        break;
        //    }
        //}

        if (errorIDP == 0) {
            var jsonstr = '';
            var JsonGoals = {};
            var strtbl = '';
            tableIDP.rows().every(function (rowIdx, tableLoop, rowLoop) {
                JsonGoals["EmpID"] = $empId;
                JsonGoals["LineNumber"] = 4000 + parseInt(rowIdx + 1);
                JsonGoals["goalType"] = 'IDP';
                JsonGoals["GoalDesc"] = ($('#PerformanceExpectation' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#PerformanceExpectation' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure"] = ($('#CompetencyFunctional' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompetencyFunctional' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalResult"] = ($('#DevelopmentalActivity' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#DevelopmentalActivity' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalStatus"] = ' ';
                JsonGoals["GoalRemarks"] = ' ';
                JsonGoals["CompDate"] = ($('#ActivityDeadline' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#ActivityDeadline' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalWeight"] = 0;
                JsonGoals["SelfRate"] = 0;
                JsonGoals["MgrRate"] = 0;
                JsonGoals["GoalMeasure1"] = '';
                JsonGoals["GoalMeasure2"] = '';
                JsonGoals["GoalMeasure3"] = '';
                JsonGoals["GoalMeasure4"] = '';
                JsonGoals["GoalMeasure5"] = '';
                JsonGoals["Others"] = ($('#CompentencyOthers' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompentencyOthers' + parseInt(rowIdx + 1)).val();
                strtbl += JSON.stringify(JsonGoals) + ',';
                jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';
            });
            var resultEle = document.getElementById("json-result");
            resultEle.value = jsonstr;
            errorIDP = SaveGoalsJSON(resultEle.value);
            resultEle.style.display = 'none';
        }
        else {
            errorIDP = 1;
        }

        if (errorGoals == 0 && errorIDP == 0) {
            sendMail(mailTo, mailCcArray, mailBody, mailSubject);
            UpdatePMSStatus(empId, pmsStatus);
            AddTrail(pmsStatus, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
        }
        else {
            swal({
                type: "error",
                text: "Goals and IDP are not saved properly. Please try again."
            });
        }
    }
    else {
        swal({
            type: "error",
            text: "Please check goal weight distribution or put atleast one individual development plan"
        });
    }
}

/*
---------------------------------------------------------------------------------------------
| This functions initializes section 1(GOALS) table NOT EDITABLE                            |
| Uses local storage, html data attribute and ajax                                          |
| The table is initialized as jquery datatable                                              |
| Reference: (Datatables) https://datatables.net/                                           |
|            https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
function InitTblSection1NotEditable(empId) {
    $('#tblSection1').DataTable().destroy();
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetGoals",
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                var dataLength = myData.data.length;

                $('#tblSection1').DataTable({
                    "scrollX": true,
                    scrollY: "500px",
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        title: 'Goal Type',
                        data: 'GoalType',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            $jobLevel = $('#txtJobLevel').val();
                            if ($jobLevel == 'DIRECTOR') {
                                if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Corp') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'DivDept') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='DivDept' selected>DivDept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind' selected>Ind</option></select>");
                                }
                            } else {
                                if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Corp') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Div') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp'>Corp</option><option value ='Div' selected>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else if (data == 'Dept') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept' selected>Dept</option><option value ='Ind'>Ind</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' disabled='disabled' style='height:13px;><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'selected>Ind</option></select>");
                                }
                            }

                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "GoalDesc",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "30%"
                    },
                    {
                        title: 'Performance Measure 1',
                        data: "GoalMeasure1",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure1-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure1-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure1-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 2',
                        data: "GoalMeasure2",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure2-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure2-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure2-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 3',
                        data: "GoalMeasure3",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure3-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure3-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure3-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 4',
                        data: "GoalMeasure4",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure4-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure4-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure4-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        title: 'Performance Measure 5',
                        data: "GoalMeasure5",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure5-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure5-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure5-' + rowIndex + '" rows="4" disabled="disabled" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "CompDate",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else if (data === undefined) {
                                var select = $('<input readonly="readonly" type="text" value="" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "15px"
                    },
                    {
                        data: "GoalWeight",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="font-weight:bold; text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else if (data === undefined) {
                                var select = $('<input readonly="readonly" type="text" value="" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="font-weight:bold; text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else {
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="font-weight:bold; text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }

                            return select.prop("outerHTML");
                        },
                        width: "10px"
                    },
                    {
                        data: "Status",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data === undefined) {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'On-track') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Done') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done' selected>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Overdue') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue' selected>Overdue</option></select>");
                            }
                            else {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }

                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "Remarks",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="goalRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="goalRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="goalRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "20%"
                    }
                    ]
                });
}
},
error: function (xhr, err) {
    alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
    alert("responseText: " + xhr.responseText);
}
}).done(function () {
    var table = $('#tblSection1').DataTable();
    var rowCount = table.data().count();

    for (i = 1; i <= rowCount; i++) {
        $('#goalType' + i).on('focus', function () {
            previousValue = $(this).val();
        }).on('change', function () {
            $(this).val(previousValue);
        });
    }

    InitWSGoalWeightValidation(1, rowCount);
    $('#btnaddgoal').hide();
    $('#btndeletegoal').hide();

    $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
    });

    $('.onlynumber').on('focus', function () {
            this.select();

            if($(this).val() == ''){
                $(this).val(0);
            }
        });

    $('.onlynumber').on('blur', function(){
            if($(this).val() == ''){
                $(this).val(0);
            }
                var tableGoals = $('#tblSection1').DataTable();
                var infoGoals = tableGoals.page.info();
                var rowCountGoals = infoGoals.recordsTotal;
                InitWSGoalWeightValidation(1, rowCountGoals);
    });
});
}

/*
---------------------------------------------------------------------------------------------
| This functions initializes section 4(IDP) table  NOT EDITABLE                             |
| Uses local storage, html data attribute and ajax                                          |
| The table is initialized as jquery datatable                                              |
| Reference: (Datatables) https://datatables.net/                                           |
|            https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
function InitIDPNotEditable(empId) {
    $('#tblSection4').DataTable().destroy();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetIDP",
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                var dataLength = myData.data.length;

                $('#tblSection4').DataTable({
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        data: "PerformanceExpectation",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }

                            return select.prop("outerHTML");
                        },
                        width: "300px"
                    },
                    {
                        data: "CompetencyFunctional",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            _rows = rowIndex;
                            if (data === null) {
                                $empId = localStorage.getItem("pms_empId");
                                $encryptedEvalYear = localStorage.getItem("pms_evalYear");
                                GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowIndex, data);
                                select = $("<select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' disabled='disabled' style='height: 12px; width: 84%;'></select><input type='text' value='" + data + "' class='form-control form-control-sm sec1td' id='CompentencyOthers" + rowIndex + "' disabled='disabled' style='text-align: center; width: 100 %; color: black; padding-right: 0px; padding-left: 0px;'>");
                            }
                            else if (data === undefined) {
                                $empId = localStorage.getItem("pms_empId");
                                $encryptedEvalYear = localStorage.getItem("pms_evalYear");
                                GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowIndex, data);
                                select = $("<select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' disabled='disabled' style='height: 12px; width: 84%;'></select><input type='text' value='" + data + "' class='form-control form-control-sm sec1td' id='CompentencyOthers" + rowIndex + "' disabled='disabled' style='text-align: center; width: 100 %; color: black; padding-right: 0px; padding-left: 0px;'>");
                            }
                            else {
                                //$('#CompetencyFunctional' + rowIndex).val(data);
                                data = data.replace(/["]/g, "");
                                select = $("<div><select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' disabled='disabled' style='height: 12px; width: 84%;'></select><textarea value='' class='form-control form-control-sm sec1td' id='CompentencyOthers" + rowIndex + "' disabled='disabled' style='width: 90%; color: black; padding-right: 10px; padding-left: 10px;margin-top:0.5em'></textarea></div>");
                                $empId = localStorage.getItem("pms_empId");
                                $encryptedEvalYear = localStorage.getItem("pms_evalYear");
                                GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowIndex, data);
                                if (data == 'Others') {
                                    $('#CompentencyOthers' + rowIndex).show();
                                    $('#CompentencyOthers' + rowIndex).val(full.Others);
                                }
                            }
                            return select.prop("outerHTML");
                        },
                        width: "350px"
                    },
                    {
                        data: "DevelopmentalActivity",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' disabled='disabled' style='height: 12px; width: 84%;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                            }
                            else if (data === undefined) {
                                //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' disabled='disabled' style='height: 12px; width: 84%;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' disabled='disabled' style='height: 12px; width: 84%;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                                $('#DevelopmentalActivity' + rowIndex).val(data);
                            }
                            return select.prop("outerHTML");
                        },
                        width: "350px"
                    },
                    {
                        data: "ActivityDeadline",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else if (data === undefined) {
                                var select = $('<input readonly="readonly" type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }

                            return select.prop("outerHTML");
                        },
                        width: "100px"
                    },
                    {
                        data: "Status",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data === undefined) {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'On-track') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track' selected>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Done') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done' selected>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }
                            else if (data == 'Overdue') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue' selected>Overdue</option></select>");
                            }
                            else {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='On-track'>On-track</option><option value ='Done'>Done</option><option value ='Overdue'>Overdue</option></select>");
                            }

                            return select.prop("outerHTML");
                        }
                    },
                    {
                       data: "Remarks",
                       render: function (data, type, full, meta) {
                           var rowIndex = (meta.row) + 1;
                           if (data === null) {
                               data = ""
                               var select = $('<textarea class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                           }
                           else if (data === undefined) {
                               var select = $('<textarea class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                           }
                           else {
                               data = data.replace(/["]/g, "");
                               var select = $('<textarea class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                           }
                           return select.prop("outerHTML");
                       },
                       width: "300px"
                   }
                   ]
               });
}
},
error: function (xhr, err) {
    alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
    alert("responseText: " + xhr.responseText);
}
}).done(function () {
    $('#btnaddidp').hide();
    $('#btndeleteidp').hide();
});
}

/*
----------------------------------------------------------
| This function logs a certain action to activity logs   |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function AddTrail(action, empId, loginName) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/AddTrail",
        data: JSON.stringify({ action: action, empId: CLDecrypt(empId), loginName: CLDecrypt(loginName) }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "1") {
                swal({
                    type: 'error',
                    text: 'error logging action'
                });
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
----------------------------------------------------------
| This function initializes instructions                 |
| non-ad users                                           |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function GetReviewInfo() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetReviewInfo",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#txtReviewDateFrom').val(moment(myData.data[0]["ReviewDateFrom"]).format('MM/DD/YYYY'));
                $('#txtReviewPeriodTo').val(moment(myData.data[0]["ReviewDateTo"]).format('MM/DD/YYYY'));
                $('#txtDueDate').val(moment(myData.data[0]["DueDate"]).format('MM/DD/YYYY'));
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
----------------------------------------------------------
| This function gets review url for the next approver    |
| Uses ajax                                              |
| Reference: https://jquery.com/                         |
----------------------------------------------------------
*/
function GetReviewUrl() {
    var url;

    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/GetReviewUrl",
        data: JSON.stringify({ appYear: CLDecrypt(localStorage.getItem('pms_appYear')) }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                url = myData.data[0]["value"];
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
    return url;
}

/*
--------------------------------------------------
| This function updates PMR sent date            |
| Uses ajax                                      |
| Reference: https://jquery.com/                 |
--------------------------------------------------
*/
function UpdatePMRSentDate(empId){
    $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/UpdatePMRSentDate",
    data: JSON.stringify({ empId: empId }),
    contentType: "application/json; charset=utf-8",
    dataType: "json",
    success: function (data) {
        var myData = JSON.parse(data.d);
        if (myData == "0") {
            swal({
                type:'error',
                text:'error updating approval date'
            });
        }
    },
    error: function (request, status, error) {
        alert(request.responseText);
    }
    });
}

/*
--------------------------------------------------
| This function updates PMR sent date            |
| Uses ajax                                      |
| Reference: https://jquery.com/                 |
--------------------------------------------------
*/
function GetApprovalDates(empId){
    $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/GetApprovalDates",
    data: JSON.stringify({ empId: empId }),
    contentType: "application/json; charset=utf-8",
    dataType: "json",
    success: function (data) {
        var myData = JSON.parse(data.d);
        if (myData.err == "0") {
            if(myData.data[0]['PMRSentDate'] !== undefined && myData.data[0]['PMRSentDate'] !== null){
                $('#txtPMRSentDate').text('Date: ' + moment(myData.data[0]['PMRSentDate']).format('MM/DD/YYYY'));
            }
            else{
                 $('#txtPMRSentDate').text('Date: ');
            }

            if(myData.data[0]['App1DateOfApproval'] !== undefined && myData.data[0]['App1DateOfApproval'] !== null){
                $('#txtPMRApp1Date').text('Date: ' + moment(myData.data[0]['App1DateOfApproval']).format('MM/DD/YYYY'));
            }
            else{
                 $('#txtPMRApp1Date').text('Date: ');
            }
            
            if(myData.data[0]['App2DateOfApproval'] !== undefined && myData.data[0]['App2DateOfApproval'] !== null){

                $('#txtPMRApp2Date').text('Date: ' + moment(myData.data[0]['App2DateOfApproval']).format('MM/DD/YYYY'));
            }
            else{
                $('#txtPMRApp2Date').text('Date: ');
            }
        }
    },
    error: function (request, status, error) {
        alert(request.responseText);
    }
    });
}

/*
--------------------------------------------------
| This function gets the signature names for PMR |
--------------------------------------------------
*/
function GetSignatureNames(){
    var fullName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
    $('#txtEmployeeNameSentDate').text('Employee: ' + fullName);
    $('#txtApproverNameApproveDate').text('Line Manager: ' + $('#txtNameLineManager1').val());
    $('#txtApprover2NameApproveDate').text('2nd Level/Line Manager: ' + $('#txtNameLineManager2').val());
}

function CheckLogoutStatusByEmployee(EmpId) {
    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/CheckLogoutStatusByEmployee",
        data: JSON.stringify({ EmpId: EmpId }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            console.log("mao ni", data.d);
            if (data.d == '"1"') {
                $('#btnLogout').click();
                setInterval(function () {
                    $('.swal2-confirm').click();
                }, 1000);
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}