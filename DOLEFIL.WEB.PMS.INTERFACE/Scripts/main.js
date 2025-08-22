$(document).ready(function () {
    $('#navBar').hide();

    var isHidden = 1;
    $('#mainContent').removeClass('col-10');
    $('#mainContent').addClass('col-12');

    $('#btnList').on('click', function () {
        if (isHidden == 1) {
            $('#navBar').show();
            $('#mainContent').removeClass('col-12');
            $('#mainContent').addClass('col-10');
            isHidden = 0;
        } else {
            $('#navBar').hide();
            $('#mainContent').removeClass('col-10');
            $('#mainContent').addClass('col-12');
            isHidden = 1;
        }
    });

    $('#btnBrowse').on('click', function () {
        $('#mdlUpload').modal('show');
        $("#ExcelData").empty();

    });

    $('#btnView').on('click', function () {
        alert('test');
    });

    if (localStorage.getItem("pms_empId") === null) {
        window.location.href = "/Forms/accessdenied.aspx";
    } else {
        var isGranted = CheckAccess(CLDecrypt(localStorage.getItem("pms_SID")));
        if (isGranted >= 1) {

            if (CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'HR' || CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'HR2') {
                $("#txtempidrec").css("display", "block");
                $("#txtempidrec").val(CLDecrypt(localStorage.getItem("pms_empId")));
                $("#btnBrowse").css("display", "block");
            }


            if (CLDecrypt(localStorage.getItem('pms_appYear')) == 'CY') {
                InitSection1();
                $(document).ajaxStart(function () {
                    $("#loadingDiv").show();
                });

                $(document).ajaxStop(function () {
                    setTimeout(function () {
                        $("#loadingDiv").hide();
                    }, 1500)
                });
                $sendStatus = '';
            }
            else if (CLDecrypt(localStorage.getItem('pms_appYear')) == 'NY') {
                InitNewYear();
                $(document).ajaxStart(function () {
                    $("#loadingDiv").show();
                });

                $(document).ajaxStop(function () {
                    setTimeout(function () {
                        $("#loadingDiv").hide();
                    }, 1500)
                });
                $sendStatus = '';
            }
            else if (CLDecrypt(localStorage.getItem('pms_appYear')) == 'MY') {
                InitMidYear();
                $(document).ajaxStart(function () {
                    $("#loadingDiv").show();
                });

                $(document).ajaxStop(function () {
                    setTimeout(function () {
                        $("#loadingDiv").hide();
                    }, 1500)
                });
                $sendStatus = '';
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

    $empId = localStorage.getItem("pms_empId");
    $encryptedEvalYear = localStorage.getItem("pms_evalYear");
    setTimeout(function () {
        GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), 1);
        $('select').on('change', function (e) {
            console.log(this.value,
                this.options[this.selectedIndex].value,
                $(this).find("option:selected").val(),);
        });
    }, 3000)
});

var _rows = 0;

function EnableDisableEdit() {
    $empId = localStorage.getItem("pms_empId");
    EditAccess();
    if (CLDecrypt(localStorage.getItem("pms_editablePMR")) == '1') {
        //InitTblSection1($empId);
        InitIDP($empId);
        $('#btnaddgoal').show();
        $('#btndeletegoal').show();
        $('#btnaddidp').show();
        $('#btndeleteidp').show();
        $('#divGoalWeight').show();
        $('#divSeparator').hide();
    }
    else {
        //c
        InitIDPNotEditable($empId)
        $('#btnaddgoal').hide();
        $('#btnaddidp').hide();
        $('#btndeleteidp').hide();
        $('#btndeletegoal').hide();
        $('#divGoalWeight').show();
        $('#divSeparator').hide();
    }
}

function InitMidYear() {

    if (CLDecrypt(localStorage.getItem("pms_isPMRClosed")) == '1') {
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
        //InitSection1Tbl();
        var table = $('#tblSection1').DataTable();
        table.row.add([]).draw(false);

        var info = table.page.info();
        var rowCount = info.recordsTotal;
        for (i = 1; i <= rowCount; i++) {
            WSGoalWeightValidation(i, rowCount);
            WSGoalTypeValidation(i, rowCount)
        }
        $('#GoalWeight' + rowCount).val(0);
        InitWSGoalWeightValidation(1, rowCount);

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });
    });


    $('#btnaddidp').on('click', function () {
        var table = $('#tblSection4').DataTable();
        var rowCount = 0;
        rowCount = table.row.count();
        table.row.add([]).draw(false);
        GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowCount);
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
        $('#btnaddgoal').hide();
        $('#btnaddidp').hide();
        $('#btndeleteidp').hide();
        $('#btndeletegoal').hide();
        $('#divGoalWeight').show();
        $('#divSeparator').hide();
        $('#divComments').hide()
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


function InitNewYear() {
    if (CLDecrypt(localStorage.getItem("pms_isPMRClosed")) == '1') {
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
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");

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
        InitWSGoalWeightValidation(1, rowCount);

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });
    });

    $('#btnaddidp').on('click', function () {
        var table = $('#tblSection4').DataTable();
        var rowCount = $('#tblSection4 tr').length;
        console.log(rowCount);
        table.row.add([]).draw(false);
        GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId), rowCount);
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
                DeleteGoal($('#txtEmpId').val(), rowCount + 5000);
            }
        });
    });

    $('#btndeleteidp').on('click', function () {
        swal({
            text: 'Are you sure you to delete the last row of your IDP?',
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
                DeleteIDP($('#txtEmpId').val(), rowCount + 4000);
            }
        });
    });

    $empId = localStorage.getItem("pms_empId");
    InitIDP($empId);
    InitHeader(localStorage.getItem("pms_username"));

    $("#btnNavGoals").on("click", function (e) {
        e.preventDefault();
        $("#btnNavGoals").removeClass().addClass("nav-link active");
        $("#btnNavIdp").removeClass().addClass("nav-link");

        $('#divNextYearGoals').show();
        $('#divIdp').hide();

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $("#btnNavIdp").on("click", function (e) {
        e.preventDefault();
        $("#btnNavGoals").removeClass().addClass("nav-link");
        $("#btnNavIdp").removeClass().addClass("nav-link active");

        $('#divNextYearGoals').hide();
        $('#divIdp').show();

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnCancelEmail').on('click', function () {
        $('#emailModal').modal('hide');
    });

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

            $mailSubject = "New Year - Goals for i" + $evalYear + " of " + $empName;
            $mailBody = "Sent to approver 1" + "<br><br>Dear Sir/Ma'am" + "<br> Please see the link of my performance evaluation for your comments and/or approval."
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

    $section4paragraph = "Document specific training and development requirements and/or activities (developmental assignment, projects, knowledge, skills and behaviors) discussed and agreed with your Line Manager at the start of the year that would directly support achievement of set performance goals/objectives, as well as support opportunities for Employee to realize full potential.";

    $section5paragraph = "Guideline for setting objectives: Specific Objectives should be set using the SMART criteria <br> "
        + "<b>Specific:</b> Objectives should be specific and clear not vague and general. Specific objectives should include verb acting on a noun that specifies what will be done and identifies end results."
        + " <br> <b>Measurable:</b> Objectives must be measurable both at the beginning and at the end of the period. Measures are related to the standards applicable to the objective and the job. "
        + "<br> <b>Attainable:</b> Objectives must be challenging, stretched but achievable and realistic by due date. Easy or too difficult objectives are de-motivating and detrimental for the company. Observation and knowledge of capability, drive and motivation, past achievements, external requirements, demands of the situation, among others are used to evaluate and set stretch objectives."
        + "<br> <b>Relevant:</b> Objectives must be relevant and aligned towards achievement of set business objectives for the year."
        + "Time Bounded: all objectives need to have a deadline.";

    $('#section1Instruction').html($section5paragraph);
    $('#section4Instruction').html($section4paragraph);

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

function InitSection1() {

    if (CLDecrypt(localStorage.getItem("pms_isPMRClosed")) == '1') {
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
    $("#btnRecords").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");

    $('#pmrHeader').show();
    $('#divGoals').hide();
    $('#divCompetencies').hide();
    $('#divIdp').hide();
    $('#pmrRecords').hide();
    $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();

    $empId = localStorage.getItem("pms_empId");
    $encryptedEvalYear = localStorage.getItem("pms_evalYear");

    GetComments($empId, $encryptedEvalYear);
    EnableDisableEdit();
    InitTblSection1($empId);

    InitTblSection2($empId);
    //InitTblSection1Validation();
    InitHeader(localStorage.getItem("pms_username"));
    //GetCoreLeadership(CLDecrypt($encryptedEvalYear), CLDecrypt($empId));

    var tbSection1 = $('#example').DataTable();
    var counter = 1;

    $('#btnCancelEmail').on('click', function () {
        $('#emailModal').modal('hide');
    });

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

            $mailSubject = "Year End - Goals for i" + $evalYear + " of " + $empName;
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

    $section1paragraph = "This section is composed of four (4) columns. Columns I to IV must be filled out at the start of the Performance Management Cycle. Performance levels are operationally defined in Column II (as Performance Measures) to serve as basis for assigning a specific score. Weights in Column IV should add up to 100%.<br>"
        + "<br>" + "<b>Corporate Goals</b> - The first goals must be enlisted and given weight according to the assigned values per Job Level.  The goals are  pre-set by the Top Management after the Dolefil Strategic Plan and will therefore be incorporated in every Dolefil Employee's goals."

        + "<br>" + "<b>Division Objectives</b> -   List 3 - 5 objectives that are critical and vital to the success of the business objectives and for which the division is accountable in i" + CLDecrypt(localStorage.getItem('pms_evalYear')) + ".  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the division and are aligned to Dolefil business objectives and results."

        + "<br>" + "<b>Individual</b> - List 3 - 5 goals that the employee is accountable in i" + CLDecrypt(localStorage.getItem('pms_evalYear')) + ".  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the employee and align to Dolefil business objectives and results. <br><br>";

    $section2paragraph = "This section is used to document the Performance expectations against the Core Values, Core Competencies and Leadership Competencies.  Employee and line manager should collectively define the expected results and/or behaviours for each of the competencies.  Line Manager and employee should update the competencies at the first half of the year and as needed throughout the year. Competencies in this sheet will be supported by Critical Incident/s (CIs). CIs describe when, where, and how an employee has exhibited a particular competency. CIs are classified into Positive and Negative Critical Incidents. <br><br>";
    $section3paragraph = "In order to determine the Employee’s overall performance rating, please accomplish each SECTION SCORESHEET. Kindly refer to the previous pages and transfer the values to the tables below in order to complete this final section. The formula for obtaining weighted scores is as follows: Score x Weight = Weighted Score; add all Weighted Scores to arrive at the Overall Score.";
    $section4paragraph = "Document specific training and development requirements and/or activities (developmental assignment, projects, knowledge, skills and behaviors) discussed and agreed with your Line Manager at the start of the year that would directly support achievement of set performance goals/objectives, as well as support opportunities for Employee to realize full potential.";

    $('#section1Instruction').html($section1paragraph);
    $('#section2Instruction').html($section2paragraph);
    $('#section3Instruction').html($section3paragraph);
    $('#section4Instruction').html($section4paragraph);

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

    $('#btnEmployeeHeader').on('click', function () {
        $('#pmrHeader').show();
        $('#divGoals').hide();
        $('#divCompetencies').hide();
        $('#divIdp').hide();
        $('#divPerformanceSummary').hide();
        $('#pmrRecords').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        //$("#btnRecords").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection1').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').show();
        $('#divCompetencies').hide();
        $('#divIdp').hide();
        $('#divPerformanceSummary').hide();
        $('#pmrRecords').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnRecords").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection2').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').hide();
        $('#divCompetencies').show();
        $('#divIdp').hide();
        $('#divPerformanceSummary').hide();
        $('#pmrRecords').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnRecords").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection3').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').hide();
        $('#divCompetencies').hide();
        $('#divIdp').hide();
        $('#divPerformanceSummary').show();
        $('#pmrRecords').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection5").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnRecords").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection4').on('click', function () {
        $('#pmrHeader').hide();
        $('#divGoals').hide();
        $('#divCompetencies').hide();
        $('#divIdp').show();
        $('#divPerformanceSummary').hide();
        $('#pmrRecords').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnRecords").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    //$('#btnaddgoal').on('click', function () {
    //    var table = $('#tblSection1').DataTable();
    //    table.row.add([]).draw(false);

    //    var info = table.page.info();
    //    var rowCount = info.recordsTotal;
    //    for (i = 1; i <= rowCount; i++) {
    //        WSGoalWeightValidation(i, rowCount);
    //        WSGoalTypeValidation(i, rowCount)
    //        WSSelfRateValidation(i, rowCount)
    //    }
    //    $('#GoalWeight' + rowCount).val(0);
    //    InitWSGoalWeightValidation(1, rowCount);

    //    $('.onlynumber').delimit({
    //        numbers: true,
    //        backSpace: true,
    //        dot: true
    //    });

    //    $('.onlynumber').on('focus', function () {
    //        this.select();

    //        if ($(this).val() == '') {
    //            $(this).val(0);
    //        }
    //    });

    //    $('.onlynumber').on('blur', function () {
    //        if ($(this).val() == '') {
    //            $(this).val(0);
    //        }
    //        var tableGoals = $('#tblSection1').DataTable();
    //        var infoGoals = tableGoals.page.info();
    //        var rowCountGoals = infoGoals.recordsTotal;
    //        InitWSGoalWeightValidation(1, rowCountGoals);
    //    });
    //});

    //$('#btnaddidp').on('click', function () {
    //    var table = $('#tblSection4').DataTable();
    //    table.row.add([]).draw(false);
    //});

    //$('#btndeletegoal').on('click', function () {
    //    swal({
    //        text: 'Are you sure you want to delete the last row of your goal?',
    //        type: 'info',
    //        showCancelButton: true,
    //        confirmButtonColor: '#3085d6',
    //        cancelButtonColor: '#d33',
    //        confirmButtonText: 'Confirm'
    //    }).then(function () {
    //        var table = $('#tblSection1').DataTable();
    //        var info = table.page.info();
    //        var rowCount = info.recordsTotal;

    //        if (rowCount > 1) {
    //            DeleteGoal($('#txtEmpId').val(), rowCount + 5000)
    //        }
    //    });
    //});

    //$('#btndeleteidp').on('click', function () {
    //    swal({
    //        text: 'Are you sure you to delete the last row of your IDP?',
    //        type: 'info',
    //        showCancelButton: true,
    //        confirmButtonColor: '#3085d6',
    //        cancelButtonColor: '#d33',
    //        confirmButtonText: 'Confirm'
    //    }).then(function () {
    //        var table = $('#tblSection4').DataTable();
    //        var info = table.page.info();
    //        var rowCount = info.recordsTotal;

    //        if (rowCount > 1) {
    //            DeleteIDP($('#txtEmpId').val(), rowCount + 4000)
    //        }
    //    });
    //});

    //$('#btnSaveGoals').on('click', function () {
    //    swal({
    //        text: 'Are you sure you want save changes?',
    //        type: 'info',
    //        showCancelButton: true,
    //        confirmButtonColor: '#3085d6',
    //        cancelButtonColor: '#d33',
    //        confirmButtonText: 'Confirm'
    //    }).then(function () {
    //        SavePMS();
    //        //EditAccess();
    //        EnableDisableEdit();
    //    });
    //});
}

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
                $('#txtEmployeeName').html('<u><b>' + myData.data[0]["LastName"] + ", " + myData.data[0]["FirstName"] + '</b></u>');
                $('#txtLineManager1Name').html('<u><b>' + myData.data[0]["LineManager"] + '</b></u>');
                if (myData.data[0]["LineManager2"] == '') {
                    $('#txtLineManager2Name').html('<u><b>' + myData.data[0]["LineManager"] + '</b></u>');
                }
                else {
                    $('#txtLineManager2Name').html('<u><b>' + myData.data[0]["LineManager2"] + '</b></u>');
                }
                InitTblSection1Validation();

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
                    scrollX: true,
                    scrollY: true,
                    scrollCollapse: false,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    "bAutoWidth": false,
                    //"columnDefs": [
                    //    { "width": "5%", "targets": 0 },
                    //    { "width": "25%", "targets": 1 },
                    //    { "width": "25%", "targets": 2 },
                    //    { "width": "25%", "targets": 3 },
                    //    { "width": "10%", "targets": 4 },
                    //    { "width": "10%", "targets": 5 },
                    //    { "width": "5%", "targets": 6 },
                    //    { "width": "10%", "targets": 7 }
                    //],
                    columns: [
                        {
                            data: 'GoalType',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === undefined) {
                                    var select = $('<select class="custom-select form-control-sm sec1td" id="goalType' + rowIndex + '" rows="4" style="height:13px;"<option value="None"></option><option value ="Corp" selected>Corp</option><option value ="DivDept">DivDept</option><option value ="Ind">Ind</option></select><br><a href="#"><i class="fa fa-eye"></i> View Measure</a>');
                                }
                                else if (data == 'Corp') {
                                    var select = $('<select class="custom-select form-control-sm sec1td" id="goalType' + rowIndex + '" rows="4" style="height:13px;"><option value="None"></option><option value ="Corp" selected>Corp</option><option value ="DivDept">DivDept</option><option value ="Ind">Ind</option></select><br><a href="#"><i class="fa fa-eye"></i> View Measure</a>');
                                }
                                else if (data == 'DivDept') {
                                    var select = $('<select class="custom-select form-control-sm sec1td" id="goalType' + rowIndex + '" rows="4" style="height:13px;"><option value="None"></option><option value ="Corp" selected>Corp</option><option value ="DivDept">DivDept</option><option value ="Ind">Ind</option></select><br><a href="#"><i class="fa fa-eye"></i> View Measure</a>');
                                }
                                else {
                                    var select = $('<select class="custom-select form-control-sm sec1td" id="goalType' + rowIndex + '" rows="4" style="height:13px;""><option value="None"></option><option value ="Corp" selected>Corp</option><option value ="DivDept">DivDept</option><option value ="Ind">Ind</option></select><br><a href="#"><i class="fa fa-eye"></i> View Measure</a>');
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
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return data;
                                //return select.prop("outerHTML");
                            }
                        },
                        {
                            data: "GoalMeasure1",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return data;
                            }
                        },
                        {
                            data: "GoalMeasure2",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return data;
                            }
                        },
                        {
                            data: "GoalMeasure3",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return data;
                            }
                        },
                        {
                            data: "GoalMeasure4",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return data;
                            }
                        },
                        {
                            data: "GoalMeasure5",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return data;
                            }
                        },
                        {
                            data: "GoalResult",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return data;
                            }
                        },
                        {
                            data: "CompDate",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                return data;
                            }
                        },
                        {
                            data: "GoalWeight",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "0";
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                                }
                                else {
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                                }

                                return data;
                            }
                        },
                        {
                            data: "SelfRate",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = 0;
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="text-align:center; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="text-align:center; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else {
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="text-align:center; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                return data;
                            },
                            "visible": false,
                            "searchable": false
                        },
                        {
                            data: "MgrRate",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = 0;
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="font-size:15px; text-align:center; font-weight: bold; font-size:15px; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="font-size:15px; text-align:center; font-weight: bold; font-size:15px; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else {
                                    var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="font-size:15px; text-align:center; font-weight: bold; font-size:15px; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                return data;
                            }
                        },
                        {
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;

                                return '<input type="text" class="form-control form-control-sm sec1td" id="WeightedScore' + rowIndex + '" style="text-align:center; font-weight: bold; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;" readonly>'
                            }
                        }
                    ]
                });
            }
            else {
                $('#tblSection1').DataTable({
                    scrollX: true,
                    scrollY: "500px",
                    scrollCollapse: false,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.status,
                    columns: [
                        {
                            data: myData.status,
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select><br><a href=''><i class='fa fa-eye'></i> View</a>");
                                return select.prop("outerHTML");
                            },
                            width: "5%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                return select.prop("outerHTML");
                            },
                            width: "5%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');

                                return select.prop("outerHTML");
                            },
                            width: "5%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                return select.prop("outerHTML");
                            },
                            width: "5%"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right;width:100%; color:black; font-size:15px; padding-right:0px; padding-left:0px;" readonly>');
                                return select.prop("outerHTML");
                            },
                            width: "5%"
                        },
                        {
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;

                                return '<input type="text" class="form-control form-control-sm sec1td" id="WeightedScore' + rowIndex + '" style="float:right;width:100%; color:black; padding-right:0px; padding-left:0px;" readonly>'
                            },
                            width: "5%"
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
            WSSelfRateValidation(i, rowCount);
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

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });
    });
}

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
                            width: "350px"
                        },
                        {
                            data: "CompetencyFunctional",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                _rows = rowIndex;
                                if (data === null) {
                                    return "<select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' style='height: 12px;'></select>'";
                                }
                                else if (data === undefined) {
                                    return "<select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' style='height: 12px;'></select>'";
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    return "<select class='custom-select form-control-sm sec1td' id='CompetencyFunctional" + rowIndex + "' style='height: 12px;'></select>'";
                                }
                                /* return select.prop("outerHTML");*/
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
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                                }
                                else if (data === undefined) {
                                    //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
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
                            width: "60px"
                        },
                        {
                            data: "Status",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'Done') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done' selected>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'NotDone') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done'>Done</option><option value ='NotDone' selected>Not done</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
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
                            width: "350px"
                        }
                    ]
                });
            }
            else {
                $('#tblSection4').DataTable({
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.status,
                    columns: [
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }

                                return select.prop("outerHTML");
                            },
                            width: "350px"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "350px"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "350px"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }

                                return select.prop("outerHTML");
                            },
                            width: "60px"
                        },
                        {
                            data: "Status",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'Done') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done' selected>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'NotDone') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done'>Done</option><option value ='NotDone' selected>Not done</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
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

function InitTblSection2(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/IfCompetencyExist",
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData == '1') {
                InitEmpCoreValues(empId);
                InitEmpLeadership(empId);
            }
            else {
                InitCoreValues();
                InitLeadership();
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    })
}

function InitEmpCoreValues(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmpCoreValues",
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                for (i = 0; i < myData.data.length; i++) {
                    var $elem = $('<input type="hidden" id="CVLineNumber' + (i + 1) + '" value="' + myData.data[i]["LineNumber"] + '"></input>');
                    $elem.appendTo(document.body);
                }
                $('#tblSection2').DataTable({
                    scrollX: true,
                    scrollY: '400px',
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    bInfo: false,
                    sort: false,
                    data: myData.data,
                    columns: [
                        {
                            data: 'CompetencyName',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CVCompetencyName' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },

                            width: "13%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CVCompetencyDesc' + rowIndex + '" rows="4" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'ActualCriticalIncident',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CVActualCriticalIncident' + rowIndex + '" rows="4" style="width:95%; color:black;">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'ActualCriticalIncident',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CVActualCriticalIncident' + rowIndex + '" rows="4" style="width:95%; color:black;">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "20%"
                        },
                        {
                            data: 'selfReview',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="CVSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align:center;  color:black; padding-right:0px; padding-left:0px;">');
                                return select.prop("outerHTML");
                            }
                        },
                        {
                            data: 'finalScore',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="CVFinalScore' + rowIndex + '" style="width:100%; font-size:15px; font-weight:bold; text-align:center;  color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                                return select.prop("outerHTML");
                            }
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
        var table = $('#tblSection2').DataTable();
        var rowCount = table.data().count();
        for (i = 1; i <= rowCount; i++) {
            InitRateDelimiter('#CVSelfReview', i);
            InitRateDelimiter('#CVFinalScore', i);
            CVSelfRateValidation(i, rowCount);
            CVFinalRateValidation(i, rowCount);
        }

        InitCVSelfRateValidation(rowCount);
        InitCVFinalRateValidation(rowCount);

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });
    });
}

function InitCoreValues() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetCoreValues",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                for (i = 0; i < myData.data.length; i++) {
                    var $elem = $('<input type="hidden" id="CVLineNumber' + (i + 1) + '" value="' + myData.data[i]["LineNumber"] + '"></input>');
                    $elem.appendTo(document.body);
                }
                $('#tblSection2').DataTable({
                    scrollX: true,
                    scrollY: '400px',
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    bInfo: false,
                    sort: false,
                    data: myData.data,
                    columns: [
                        {
                            data: 'CompetencyName',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CVCompetencyName' + rowIndex + '" rows="5" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },

                            width: "13%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CVCompetencyDesc' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CVActualCriticalIncident' + rowIndex + '" rows="5" style="width:95%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="CVSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align:center;  color:black; padding-right:0px; padding-left:0px;">');
                                return select.prop("outerHTML");
                            }
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="CVFinalScore' + rowIndex + '" style="width:100%; font-weight:bold; font-size:15px; text-align:center;  color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                                return select.prop("outerHTML");
                            }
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
        var table = $('#tblSection2').DataTable();
        var rowCount = table.data().count();

        for (i = 1; i <= rowCount; i++) {
            InitRateDelimiter('#CVSelfReview', i);
            InitRateDelimiter('#CVFinalScore', i);
            CVSelfRateValidation(i, rowCount);
            CVFinalRateValidation(i, rowCount);
        }

        InitCVSelfRateValidation(rowCount);
        InitCVFinalRateValidation(rowCount);

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });
    });
}

function InitEmpLeadership(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmpLeadership",
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                for (i = 0; i < myData.data.length; i++) {
                    var $elem = $('<input type="hidden" id="LLineNumber' + (i + 1) + '" value="' + myData.data[i]["LineNumber"] + '"></input>');
                    $elem.appendTo(document.body);
                }
                $('#tblSection22').DataTable({
                    scrollX: true,
                    scrollY: '400px',
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    bInfo: false,
                    sort: false,
                    data: myData.data,
                    columns: [
                        {
                            data: 'CompetencyName',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="LCompetencyName' + rowIndex + '" rows="5" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },

                            width: "13%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="LCompetencyDesc' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'ActualCriticalIncident',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="LActualCriticalIncident' + rowIndex + '" rows="5" style="width:95%; color:black;">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'selfReview',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="LSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align:center; color:black; padding-right:0px; padding-left:0px;">');
                                return select.prop("outerHTML");
                            }
                        },
                        {
                            data: 'finalScore',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="LFinalScore' + rowIndex + '" style="width:100%; font-weight:bold; font-size:15px; text-align:center; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                                return select.prop("outerHTML");
                            }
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
        var table = $('#tblSection22').DataTable();
        var rowCount = table.data().count();

        for (i = 1; i <= rowCount; i++) {
            InitRateDelimiter('#LSelfReview', i);
            InitRateDelimiter('#LFinalScore', i);
            LSelfRateValidation(i, rowCount);
            LFinalRateValidation(i, rowCount);
        }

        InitLSelfRateValidation(rowCount);
        InitLFinalRateValidation(rowCount);

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });
    });
}

function InitLeadership() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetLeadership",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);

            for (i = 0; i < myData.data.length; i++) {
                var $elem = $('<input type="hidden" id="LLineNumber' + (i + 1) + '" value="' + myData.data[i]["LineNumber"] + '"></input>');
                $elem.appendTo(document.body);
            }

            if (myData.err == "0") {
                $('#tblSection22').DataTable({
                    scrollX: true,
                    scrollY: '400px',
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                        {
                            data: 'CompetencyName',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="LCompetencyName' + rowIndex + '" rows="5" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "13%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="LCompetencyDesc' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="LActualCriticalIncident' + rowIndex + '" rows="5" style="width:90%; color:black;"></textarea>');
                                return select.prop("outerHTML");
                            },
                            width: "40%"
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="LSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align:center; color:black; padding-right:0px; padding-left:0px;">');
                                return select.prop("outerHTML");
                            }
                        },
                        {
                            data: 'CompetencyDesc',
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="LFinalScore' + rowIndex + '" style="width:100%; font-weight:bold; font-size:15px; text-align:center; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                                return select.prop("outerHTML");
                            }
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
        var table = $('#tblSection22').DataTable();
        var rowCount = table.data().count();

        for (i = 1; i <= rowCount; i++) {
            InitRateDelimiter('#LSelfReview', i);
            InitRateDelimiter('#LFinalScore', i);
            LSelfRateValidation(i, rowCount);
            LFinalRateValidation(i, rowCount);
        }

        InitLSelfRateValidation(rowCount);
        InitLFinalRateValidation(rowCount);

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });
    });
}

function DeleteGoal(empId, lineNumber) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteGoalIdp",
        data: JSON.stringify({ empId: empId, lineNumber: lineNumber }),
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
            else {
                alert('Failure in deleting goal');
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
        InitWSGoalWeightValidation(1, lineNumber);
    });
}

function DeleteIDP(empId, lineNumber) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteGoalIdp",
        data: JSON.stringify({ empId: empId, lineNumber: lineNumber }),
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
                else {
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


function SaveGoals(empId, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, goalResult, compDate, goalWeight, selfRate, mgrRate, i, rowCount) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveGoals",
        async: false,
        data: JSON.stringify({ empID: empId, lineNumber: lineNumber, jobLevel: jobLevel, goalType: goalType, goalDesc: goalDesc, goalMeasure: goalMeasure, goalResult: goalResult, compDate: compDate, goalWeight: goalWeight, selfRate: selfRate, mgrRate: mgrRate }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                resp = 0;
            }
            else {
                if (myData == "2") {
                    resp = 2;
                }
                else {
                    resp = 1;
                }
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

function SaveIDP(empId, lineNumber, jobLevel, PerformanceExpectation, CompetencyFunctional, DevelopmentalActivity, ActivityDeadline, goalStatus, goalRemarks) {
    var resp;
    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/SaveIDPMY",
        data: JSON.stringify({ empID: empId, lineNumber: lineNumber, jobLevel: jobLevel, goalDesc: PerformanceExpectation, goalMeasure: CompetencyFunctional, goalResult: DevelopmentalActivity, compDate: ActivityDeadline, goalStatus: goalStatus, goalRemarks: goalRemarks }),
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

function SaveCV(empId, lineNumber, jobLevel, goalType, competencyName, competencyDesc, actualCriticalIncident, selfReview, finalScore) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveCompetencies",
        async: false,
        data: JSON.stringify({ empId: empId, lineNumber: lineNumber, jobLevel: jobLevel, goalType: goalType, competencyName: competencyName, competencyDesc: competencyDesc, actualCriticalIncident: actualCriticalIncident, selfReview: selfReview, finalScore: finalScore }),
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

function SaveL(empId, lineNumber, jobLevel, goalType, competencyName, competencyDesc, actualCriticalIncident, selfReview, finalScore) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveCompetencies",
        async: false,
        data: JSON.stringify({ empId: empId, lineNumber: lineNumber, jobLevel: jobLevel, goalType: goalType, competencyName: competencyName, competencyDesc: competencyDesc, actualCriticalIncident: actualCriticalIncident, selfReview: selfReview, finalScore: finalScore }),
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

function UpdateHeaderScores(empId, sec1Rate, sec1CorpWeight, sec1DivWeight, sec1DeptWeight, sec1IndWeight, sec2Rate, sec3Rate, pmrRate, pmrRateText, PMRCommentsEMP, PMRCommentsMGR) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdateHeaderScores",
        async: false,
        data: JSON.stringify({ empId: empId, sec1Rate: sec1Rate, sec1CorpWeight: sec1CorpWeight, sec1DivWeight: sec1DivWeight, sec1DeptWeight: sec1DeptWeight, sec1IndWeight: sec1IndWeight, sec2Rate: sec2Rate, sec3Rate: sec3Rate, pmrRate: pmrRate, pmrRateText: pmrRateText, PMRCommentsEMP: PMRCommentsEMP, PMRCommentsMGR: PMRCommentsMGR }),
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

function InitRateDelimiter(elementId, rowIndex) {
    $(elementId + rowIndex).on('blur', function () {
        if ($(elementId + rowIndex).val() > 5 || $(elementId + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $(elementId + rowIndex).val(0);
        }
    });
}


function InitTblSection1Validation() {
    $jobLevel = CLDecrypt(localStorage.getItem("pms_jobLevel"));

    if ($jobLevel == 'SUPERVISOR') {
        $('#tdCorpGuide').text('30');
        $('#tdDivGuide').text('0');
        $('#tdDeptGuide').text('0');
        $('#tdIndGuide').text('45');
    }

    if ($jobLevel == 'SUPERINTENDENT') {
        $('#tdCorpGuide').text('30');
        $('#tdDivGuide').text('0');
        $('#tdDeptGuide').text('0');
        $('#tdIndGuide').text('45');
    }
    else if ($jobLevel == 'MANAGER') {
        $('#tdCorpGuide').text('40');
        $('#tdDivGuide').text('0');
        $('#tdDeptGuide').text('0');
        $('#tdIndGuide').text('45');
    }
    else if ($jobLevel == 'DIRECTOR') {
        $('#tdCorpGuide').text('50');
        $('#tdDivGuide').text('0');
        $('#tdDeptGuide').text('0');
        $('#tdIndGuide').text('45');
    }

    InitSection1Tbl();
}

function InitSection1Tbl() {
    $('#tblSection1').DataTable().destroy();

    $('#tblSection1').DataTable({
        scrollX: true,
        scrollY: true,
        scrollCollapse: false,
        paging: false,
        searching: false,
        sort: false,
        bInfo: false,
        data: null,
        columns: [
            {
                data: 'GoalType',
                render: function (data, row, meta) {
                   
                    var table = $('#tblSection1').DataTable();
                    var table_length = table.rows().count() - 1;
                    var rowIndex = table_length + 1;
                    if (isNaN(rowIndex)) {
                        rowIndex = 1;
                    } 

                    if (data === null) {
                        data = "";
                        var select = $("<select class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' rows='4' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>");
                    }
                    else if (data === undefined) {
                        var select = $("<select class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' rows='4' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>");
                    }
                    else if (data == 'Corp') {
                        var select = $("<select class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' rows='4' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>");
                    }
                    else if (data == 'DivDept') {
                        var select = $("<select class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' rows='4' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>");
                    }
                    else {
                        var select = $("<select class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' rows='4' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='Div'>Div</option><option value ='Dept'>Dept</option><option value ='Ind'selected>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>");
                    }
                    return select.prop("outerHTML");
                },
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
            },
            {
                data: "GoalMeasure",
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
                },
            },
            {
                data: "GoalMeasure",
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
                },
            },
            {
                data: "GoalMeasure",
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
                },
            },
            {
                data: "GoalMeasure",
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
                },
            },
            {
                data: "GoalMeasure",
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
                },
            },
            {
                data: "GoalResult",
                render: function (data, type, full, meta) {
                    var rowIndex = (meta.row) + 1;
                    if (data === null) {
                        data = "";
                        var select = $('<textarea  class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                    }
                    else if (data === undefined) {
                        var select = $('<textarea  class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                    }
                    else {
                        data = data.replace(/["]/g, "");
                        var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                    }
                    return select.prop("outerHTML");
                },
            },
            {
                data: "CompDate",
                render: function (data, type, full, meta) {
                    var rowIndex = (meta.row) + 1;
                    if (data === null) {
                        data = "";
                        var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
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
            },
            {
                data: "GoalWeight",
                render: function (data, type, full, meta) {
                    var rowIndex = (meta.row) + 1;
                    if (data === null) {
                        data = "";
                        var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                    }
                    else if (data === undefined) {
                        var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                    }
                    else {
                        var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                    }

                    return select.prop("outerHTML");
                },
            },
            {
                data: "SelfRate",
                render: function (data, type, full, meta) {
                    var rowIndex = (meta.row) + 1;
                    if (data === null) {
                        data = 0;
                        var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                    }
                    else if (data === undefined) {
                        var select = $('<input  type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                    }
                    else {
                        var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                    }
                    return select.prop("outerHTML");
                },
                "visible": false
            },
            {
                data: "MgrRate",
                render: function (data, type, full, meta) {
                    var rowIndex = (meta.row) + 1;
                    if (data === null) {
                        data = 0;
                        var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                    }
                    else if (data === undefined) {
                        var select = $('<input  type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                    }
                    else {
                        var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                    }
                    return select.prop("outerHTML");
                },
            },
            {
                render: function (data, type, row, meta) {
                    var rowIndex = (meta.row) + 1;

                    return '<input type="text" class="form-control form-control-sm sec1td" id="WeightedScore' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly>'
                },
            }
        ],
        responsive: {
            details: {
                renderer: function (api, rowIdx, columns) {
                    var data = $.map(columns, function (col, i) {
                        return col.hidden ?
                            '<tr data-dt-row="' + col.rowIndex + '" data-dt-column="' + col.columnIndex + '">' +
                            '<td>' + col.title + ':' + '</td> ' +
                            '<td>' + col.data + '</td>' +
                            '</tr>' :
                            '';
                    }).join('');

                    return data ?
                        $('<table/>').append(data) :
                        false;
                }
            }
        },
        drawCallback: function () {
           
        }
    });
}

function InitWSGoalWeightValidation(rowIndex, totalRow) {
    var weightValue;
    var progressValue;
    var corpGuide = parseInt($('#tdCorpGuide').text());
    var divGuide = parseFloat($('#tdDivGuide').val());
    var deptGuide = parseFloat($('#tdDeptGuide').val());
    var indGuide = parseInt($('#tdIndGuide').text());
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

    $('#tdSec1WeighTotal').text(totalWeightedScore.toFixed(2));
    assignedPercentage = parseFloat($('#tdAssigned').text()) / 100;

    section1Score = totalWeightedScore * assignedPercentage;
    $('#tdSection1Score').text(section1Score.toFixed(2));

    $('#tdGoalScore').text(totalWeightedScore.toFixed(2));
    $('#tdGoalWeightedScore').text(section1Score.toFixed(2));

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
}

function WSGoalWeightValidation(rowIndex, totalRow) {
    $("#GoalWeight" + rowIndex).on('blur', function () {
        if ($('#MgrRate' + rowIndex).val() > 5 || $('#MgrRate' + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $('#MgrRate' + rowIndex).val(0)
        }
        else {
            var weightValue;
            var progressValue;
            var corpGuide = parseInt($('#tdCorpGuide').text());
            var divDeptGuide = parseInt($('#tdDivDeptGuide').text());
            var indGuide = parseInt($('#tdIndGuide').text());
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
                    tweight = weightValue + existingWeightCorp;
                    rweight = parseFloat(tweight).toFixed(2);

                    //progressValue = parseFloat((((weightValue + existingWeightCorp) / corpGuide)) * 100);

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
                        //    $("#prgCorp").text(weightValue + existingWeightCorp);
                        $("#prgCorp").text(rweight);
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

function WSGoalWeightValidation(rowIndex, totalRow) {
    $("#GoalWeight" + rowIndex).on('blur', function () {
        if ($('#MgrRate' + rowIndex).val() > 5 || $('#MgrRate' + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $('#SelfRate' + rowIndex).val(0)
        }
        else {
            var weightValue;
            var progressValue;
            var corpGuide = parseInt($('#tdCorpGuide').text());
            var divDeptGuide = parseInt($('#tdDivDeptGuide').text());
            var indGuide = parseInt($('#tdIndGuide').text());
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
            $('#tdGoalScore').text(0);
            $('#tdGoalWeightedScore').text(0);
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

function WSSelfRateValidation(rowIndex, totalRow) {
    $("#MgrRate" + rowIndex).on('blur', function () {
        if ($('#MgrRate' + rowIndex).val() > 5 || $('#MgrRate' + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $('#MgrRate' + rowIndex).val(0)
        }
        else {
            var weightValue;
            var progressValue;
            var corpGuide = parseInt($('#tdCorpGuide').text());
            var divDeptGuide = parseInt($('#tdDivDeptGuide').text());
            var indGuide = parseInt($('#tdIndGuide').text());
            var existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
            var existingWeightDivDept = parseFloat($('#prgDivDept').attr('aria-valuenow'));
            var existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
            var totalWeightedScore = 0;
            var assignedPercentage = 0;
            var section1Score = 0;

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

function WSGoalTypeValidation(rowIndex, totalRow) {
    $("#goalType" + rowIndex).on('change', function () {
        if ($('#MgrRate' + rowIndex).val() > 5 || $('#MgrRate' + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $('#MgrRate' + rowIndex).val(0)
        }
        else {
            var weightValue;
            var progressValue;
            var corpGuide = parseInt($('#tdCorpGuide').text());
            var divDeptGuide = parseInt($('#tdDivDeptGuide').text());
            var indGuide = parseInt($('#tdIndGuide').text());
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

                    //if ((existingWeightCorp + weightValue) > corpGuide) {
                    if ((rweight) > corpGuide) {
                        $("#prgCorp").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                            //"aria-valuenow": weightValue + existingWeightCorp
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
                            // "aria-valuenow": weightValue + existingWeightCorp
                            "aria-valuenow": rweight
                        });
                        $('#prgCorp').css('width', progressValue + '%');
                        // $("#prgCorp").text(weightValue + existingWeightCorp);
                        $("#prgCorp").text(rweight);
                    }
                    else {
                        $("#prgCorp").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                            //"aria-valuenow": weightValue + existingWeightCorp
                            "aria-valuenow": rweight
                        });
                        $('#prgCorp').css('width', progressValue + '%');
                        // $("#prgCorp").text(weightValue + existingWeightCorp);
                        $("#prgCorp").text(rweight);
                    }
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
                            // "aria-valuenow": weightValue + existingWeightDivDept
                            "aria-valuenow": rweight
                        });
                        $('#prgDivDept').css('width', progressValue + '%');
                        // $("#prgDivDept").text(weightValue + existingWeightDivDept);
                        $("#prgDivDept").text(rweight);
                    }
                    //else if ((existingWeightDivDept + weightValue) == divDeptGuide) {
                    else if ((rweight) == divDeptGuide) {
                        $("#prgDivDept").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                            //"aria-valuenow": weightValue + existingWeightDivDept
                            "aria-valuenow": rweight
                        });
                        $('#prgDivDept').css('width', progressValue + '%');
                        //$("#prgDivDept").text(weightValue + existingWeightDivDept);
                        $("#prgDivDept").text(rweight);
                    }
                    else {
                        $("#prgDivDept").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                            // "aria-valuenow": weightValue + existingWeightDivDept
                            "aria-valuenow": rweight
                        });
                        $('#prgDivDept').css('width', progressValue + '%');
                        // $("#prgDivDept").text(weightValue + existingWeightDivDept);
                        $("#prgDivDept").text(rweight);
                    }
                }

                else if ($('#goalType' + i).val() == 'Ind') {
                    existingWeightInd = parseFloat($('#prgInd').attr('aria-valuenow'));
                    //progressValue = parseFloat((((weightValue + existingWeightInd) / indGuide)) * 100);
                    tweight = weightValue + existingWeightInd;
                    rweight = parseFloat(tweight).toFixed(2);

                    // if ((existingWeightInd + weightValue) > indGuide) {
                    if ((rweight) > indGuide) {
                        $("#prgInd").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                            // "aria-valuenow": weightValue + existingWeightInd
                            "aria-valuenow": rweight
                        });
                        $('#prgInd').css('width', progressValue + '%');
                        //  $("#prgInd").text(weightValue + existingWeightInd);
                        $("#prgInd").text(rweight);
                    }
                    //else if ((existingWeightInd + weightValue) == indGuide) {
                    else if ((rweight) == indGuide) {
                        $("#prgInd").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
                            // "aria-valuenow": weightValue + existingWeightInd
                            "aria-valuenow": rweight
                        });
                        $('#prgInd').css('width', progressValue + '%');
                        //$("#prgInd").text(weightValue + existingWeightInd);
                        $("#prgInd").text(rweight);
                    }
                    else {
                        $("#prgInd").attr({
                            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                            //  "aria-valuenow": weightValue + existingWeightInd
                            "aria-valuenow": rweight
                        });
                        $('#prgInd').css('width', progressValue + '%');
                        //$("#prgInd").text(weightValue + existingWeightInd);
                        $("#prgInd").text(rweight);
                    }
                }
                $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
                $('#WeightedScore' + i).val($weightedScore.toFixed(2));
                totalWeightedScore = totalWeightedScore + $weightedScore;
            }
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

function InitCVSelfRateValidation(totalRow) {
    /*Core values */
    $CVscore = 0;
    $CVWeight = 0;
    $CVWeightedScore = 0;
    $averageDividend = 0;

    for (i = 1; i <= totalRow; i++) {
        if (parseFloat($('#CVSelfReview' + i).val()) != 0) {
            $CVscore = $CVscore + parseFloat($('#CVSelfReview' + i).val());
            $averageDividend += 1;
        }
    }

    if ($averageDividend != 0) {
        $CVscore = $CVscore / $averageDividend;
        $('#txtaverageCVselfrate').val($CVscore.toFixed(2));
    }
    else {
        $('#txtaverageCVselfrate').val(0);
    }
}

function CVSelfRateValidation(rowIndex, totalRow) {
    $("#CVSelfReview" + rowIndex).on('blur', function () {
        $CVscore = 0;
        $CVWeight = 0;
        $CVWeightedScore = 0;
        $averageDividend = 0;

        for (i = 1; i <= totalRow; i++) {
            if (parseFloat($('#CVSelfReview' + i).val()) != 0) {
                $CVscore = $CVscore + parseFloat($('#CVSelfReview' + i).val());
                $averageDividend += 1;
            }
        }

        if ($averageDividend != 0) {
            $CVscore = $CVscore / $averageDividend;
            $('#txtaverageCVselfrate').val($CVscore.toFixed(2));
        }
        else {
            $('#txtaverageCVselfrate').val(0);
        }
    });
}

function InitLSelfRateValidation(totalRow) {
    /*Leadership */
    $Lscore = 0;
    $LWeight = 0;
    $LWeightedScore = 0;
    $averageDividend = 0;

    for (i = 1; i <= totalRow; i++) {
        if (parseFloat($('#LSelfReview' + i).val()) != 0) {
            $Lscore = $Lscore + parseFloat($('#LSelfReview' + i).val());
            $averageDividend += 1;
        }
    }

    if ($averageDividend != 0) {
        $Lscore = $Lscore / $averageDividend;
        $('#txtAverageLSelfRate').val($Lscore.toFixed(2));
    }
    else {
        $('#txtAverageLSelfRate').text(0);
    }
}

function LSelfRateValidation(rowIndex, totalRow) {
    $("#LSelfReview" + rowIndex).on('blur', function () {
        $Lscore = 0;
        $LWeight = 0;
        $LWeightedScore = 0;
        $averageDividend = 0;

        for (i = 1; i <= totalRow; i++) {
            if (parseFloat($('#LSelfReview' + i).val()) != 0) {
                $Lscore = $Lscore + parseFloat($('#LSelfReview' + i).val());
                $averageDividend += 1;
            }
        }

        if ($averageDividend != 0) {
            $Lscore = $Lscore / $averageDividend;
            $('#txtAverageLSelfRate').val($Lscore.toFixed(2));
        }
        else {
            $('#txtAverageLSelfRate').val(0);
        }
    });
}

function InitCVFinalRateValidation(totalRow) {
    $CVscore = 0;
    $CVWeight = 0;
    $CVWeightedScore = 0;
    $averageDividend = 0;

    for (i = 1; i <= totalRow; i++) {
        if (parseFloat($('#CVFinalScore' + i).val()) != 0) {
            $CVscore = $CVscore + parseFloat($('#CVFinalScore' + i).val());
            $averageDividend += 1;
        }
    }

    $CVWeight = parseFloat($('#tdCVWeight').text());
    if ($averageDividend != 0) {
        $CVscore = $CVscore / $averageDividend;
        $('#tdCVScore').text($CVscore.toFixed(2));
        $('#txtaverageCVfinalrate').val($CVscore.toFixed(2));
    }
    else {
        $('#tdCVScore').text(0);
        $('#txtaverageCVfinalrate').val(0);
    }

    $CVWeightedScore = parseFloat(($CVWeight / 100) * $CVscore);

    $("#tdCVWeightedScore").text($CVWeightedScore.toFixed(2));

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
}

function CVFinalRateValidation(rowIndex, totalRow) {
    $("#CVFinalScore" + rowIndex).on('blur', function () {
        $CVscore = 0;
        $CVWeight = 0;
        $CVWeightedScore = 0;
        $averageDividend = 0;

        for (i = 1; i <= totalRow; i++) {
            if (parseFloat($('#CVFinalScore' + i).val()) != 0) {
                $CVscore = $CVscore + parseFloat($('#CVFinalScore' + i).val());
                $averageDividend += 1;
            }
        }

        $CVWeight = parseFloat($('#tdCVWeight').text());
        if ($averageDividend != 0) {
            $CVscore = $CVscore / $averageDividend;
            $('#tdCVScore').text($CVscore.toFixed(2));
            $('#txtaverageCVfinalrate').val($CVscore.toFixed(2));
        }
        else {
            $('#tdCVScore').text(0);
            $('#txtaverageCVfinalrate').val(0);
        }

        $CVWeightedScore = parseFloat(($CVWeight / 100) * $CVscore);

        $("#tdCVWeightedScore").text($CVWeightedScore.toFixed(2));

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

function InitLFinalRateValidation(totalRow) {
    $Lscore = 0;
    $LWeight = 0;
    $LWeightedScore = 0;
    $averageDividend = 0;

    for (i = 1; i <= totalRow; i++) {
        if (parseFloat($('#LFinalScore' + i).val()) != 0) {
            $Lscore = $Lscore + parseFloat($('#LFinalScore' + i).val());
            $averageDividend += 1;
        }
    }

    $LWeight = parseFloat($('#tdLWeight').text());

    if ($averageDividend != 0) {
        $Lscore = $Lscore / $averageDividend;
        $('#tdLScore').text($Lscore.toFixed(2));
        $('#txtAverageLFinalRate').val($Lscore.toFixed(2));
    }
    else {
        $('#tdLScore').text(0);
        $('#txtAverageLFinalRate').val(0);
    }

    $LWeightedScore = parseFloat(($LWeight / 100) * $Lscore);

    $("#tdLWeightedScore").text($LWeightedScore.toFixed(2));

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
}

function LFinalRateValidation(rowIndex, totalRow) {
    $("#LFinalScore" + rowIndex).on('blur', function () {
        $Lscore = 0;
        $LWeight = 0;
        $LWeightedScore = 0;
        $averageDividend = 0;

        for (i = 1; i <= totalRow; i++) {
            if (parseFloat($('#LFinalScore' + i).val()) != 0) {
                $Lscore = $Lscore + parseFloat($('#LFinalScore' + i).val());
                $averageDividend += 1;
            }
        }

        $LWeight = parseFloat($('#tdLWeight').text());

        if ($averageDividend != 0) {
            $Lscore = $Lscore / $averageDividend;
            $('#tdLScore').text($Lscore.toFixed(2));
            $('#txtAverageLFinalRate').val($Lscore.toFixed(2));
        }
        else {
            $('#tdLScore').text(0);
            $('#txtAverageLFinalRate').val(0);
        }

        $LWeightedScore = parseFloat(($LWeight / 100) * $Lscore);

        $("#tdLWeightedScore").text($LWeightedScore.toFixed(2));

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

function UpdatePMSStatus(empId, pmsStatus) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdatePMRStatus",
        async: false,
        data: JSON.stringify({ empId: empId, pmsStatus: pmsStatus }),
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
            cancelButtonColor: '#d33',
            confirmButtonText: 'Ok'
        }).then(function () {
            $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
            $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
            $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
            $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
            $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
            $("#btnRecords").removeClass().addClass("btn btn-color btn-sm btn-primary");

            $('#pmrHeader').show();
            $('#divGoals').hide();
            $('#divCompetencies').hide();
            $('#divIdp').hide();
            $('#pmrRecords').hide();

            InitHeader(localStorage.getItem("pms_username"));
        });
    });
}

function UpdatePMSStatusNoMail(empId, pmsStatus) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdatePMRStatus",
        async: false,
        data: JSON.stringify({ empId: empId, pmsStatus: pmsStatus }),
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


function sendjson(istr) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SendJSON",
        async: false,
        data: JSON.stringify({ str: istr }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                //  InitHeader(localStorage.getItem("pms_username"));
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


function SavePMS() {
    $prgCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
    $prgDiv = parseFloat($('#prgDiv').attr('aria-valuenow'));
    $prgDept = parseFloat($('#prgDept').attr('aria-valuenow'));
    $prgInd = parseFloat($('#prgInd').attr('aria-valuenow'));

    $corpGuide = parseInt($('#tdCorpGuide').text());
    $divGuide = parseFloat($('#tdDivGuide').val());
    $deptGuide = parseFloat($('#tdDeptGuide').val());
    $indGuide = parseInt($('#tdIndGuide').text());

    var tableGoals = $('#tblSection1').DataTable();
    var tableIDP = $('#tblSection4').DataTable();
    var tableCV = $('#tblSection2').DataTable();
    var tableL = $('#tblSection22').DataTable();

    var infoGoals = tableGoals.page.info();
    var infoIDP = tableIDP.page.info();
    var infoCV = tableCV.page.info();
    var infoL = tableL.page.info();

    var rowCountGoals = infoGoals.recordsTotal;
    var rowCountIDP = infoIDP.recordsTotal;
    var rowCountCV = infoCV.recordsTotal;
    //var rowCountL = infoL.recordsTotal;

    var errorGoals = 0;
    var errorIDP = 0;
    var errorCV = 0;
    var errorL = 0;
    var headerError = 0;
    $empId = CLDecrypt(localStorage.getItem("pms_empId"));
    $jobLevel = CLDecrypt(localStorage.getItem("pms_jobLevel"));

    idpcheck1 = $('#PerformanceExpectation1').val();
    idpcheck2 = $('#CompetencyFunctional1').val();
    idpcheck3 = $('#DevelopmentalActivity1').val();
    idpcheck4 = $('#ActivityDeadline1').val();

    //var table = $('#tblSection1').DataTable();
    //var st = [];
    //var strtbl = '';
    //var jsonstr = '';
    //table.rows().every(function (rowIdx, tableLoop, rowLoop) {
    //alert(JSON.stringify(this.data()));
    // ... do something with data(), or this.node(), etc
    //$.extend( object1, object2 );
    //alert(JSON.stringify(st));
    // st = jsonConcat(st, this.data());
    //alert(JSON.stringify(st));
    // st =  $.extend(st, this.data());
    // alert(JSON.stringify(st));
    //    strtbl += JSON.stringify(this.data()) + ',';

    //});
    //jsonstr = '[' + strtbl.substring(0, strtbl.length-1) + ']';
    //alert(jsonstr);

    //$prgCorp == $corpGuide && 

    if (($prgDiv == $divGuide && $prgDept == $deptGuide && $prgInd == $indGuide) && (idpcheck1 != '' && idpcheck2 != '' && idpcheck3 != '' && idpcheck4 != '')) {
        //for (i = 1; i <= rowCountGoals; i++) {
        //    if (errorGoals == 0) {
        //        $lineNumber = i + 5000;
        //        $goalType = $('#goalType' + i).val();
        //        $goalDesc = $('#GoalDesc' + i).val();
        //        $goalMeasure = $('#GoalMeasure' + i).val();
        //        $goalResult = $('#GoalResult' + i).val();
        //        $compDate = $('#CompDate' + i).val();
        //        $goalWeight = parseFloat($('#GoalWeight' + i).val() / 100.000); //dansob
        //        $selfRate = 0;
        //        $mgrRate = $('#MgrRate' + i).val();

        //        if ($goalType != 'None') {
        //            errorGoals = SaveGoals($empId, $lineNumber, $jobLevel, $goalType, $goalDesc, $goalMeasure, $goalResult, $compDate, $goalWeight, $selfRate, $mgrRate, i, rowCountGoals);
        //        }
        //    }
        //    else {

        //        if (errorGoals == 2) {
        //            errorGoals = 2;
        //        }
        //        else {
        //            errorGoals = 1;
        //        }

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
                JsonGoals["GoalResult"] = ($('#GoalResult' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalResult' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalStatus"] = ' ';
                JsonGoals["GoalRemarks"] = ' ';
                JsonGoals["CompDate"] = ($('#CompDate' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompDate' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalWeight"] = ($('#GoalWeight' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#GoalWeight' + parseInt(rowIdx + 1)).val() / 100;
                JsonGoals["SelfRate"] = 0;
                JsonGoals["MgrRate"] = ($('#MgrRate' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#MgrRate' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure1"] = ($('#GoalMeasure1-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure1-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure2"] = ($('#GoalMeasure2-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure2-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure3"] = ($('#GoalMeasure3-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure3-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure4"] = ($('#GoalMeasure4-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure4-' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure5"] = ($('#GoalMeasure5-' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure5-' + parseInt(rowIdx + 1)).val();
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
        //        $idpStatus = $('#idpStatus' + i).val();
        //        $idpRemarks = $('#idpRemarks' + i).val();

        //        errorIDP = SaveIDP($empId, $lineNumber, $jobLevel, $PerformanceExpectation, $CompetencyFunctional, $DevelopmentalActivity, $ActivityDeadline, $idpStatus, $idpRemarks);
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
                JsonGoals["GoalStatus"] = ($('#idpStatus' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#idpStatus' + parseInt(rowIdx + 1)).val();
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

        //for (i = 1; i <= rowCountCV; i++) {
        //    if (errorCV == 0) {
        //        $lineNumber = $('#CVLineNumber' + i).val();
        //        $competencyName = $('#CVCompetencyName' + i).val();
        //        $competencyDesc = $('#CVCompetencyDesc' + i).val();
        //        $CVactualCriticalIncident = $('#CVActualCriticalIncident' + i).val();
        //        $CVSelfReview = $('#CVSelfReview' + i).val();
        //        $CVFinalScore = $('#CVFinalScore' + i).val();

        //       errorCV = SaveCV($empId, $lineNumber, $jobLevel, 'CV', $competencyName, $competencyDesc, $CVactualCriticalIncident, $CVSelfReview, $CVFinalScore);
        //    }
        //    else {
        //        errorCV = 1;
        //        break;
        //    }
        //}

        //if (errorCV == 0) {
        //    var jsonstr = '';
        //    var JsonGoals = {};
        //    var strtbl = '';
        //    tableCV.rows().every(function (rowIdx, tableLoop, rowLoop) {
        //        JsonGoals["EmpID"] = $empId;
        //        JsonGoals["LineNumber"] = 2000 + parseInt(rowIdx + 1);
        //        JsonGoals["goalType"] = 'CV';
        //        JsonGoals["GoalDesc"] = ($('#CVCompetencyName' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CVCompetencyName' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalMeasure"] = ($('#CVCompetencyDesc' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CVCompetencyDesc' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalResult"] = ($('#CVActualCriticalIncident' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CVActualCriticalIncident' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalStatus"] = ' ';
        //        JsonGoals["GoalRemarks"] = ' ';
        //        JsonGoals["CompDate"] = ' ';
        //        JsonGoals["GoalWeight"] = 0;
        //        JsonGoals["SelfRate"] = ($('#CVSelfReview' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#CVSelfReview' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["MgrRate"] = ($('#CVFinalScore' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#CVFinalScore' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalMeasure1"] = '';
        //        JsonGoals["GoalMeasure2"] = '';
        //        JsonGoals["GoalMeasure3"] = '';
        //        JsonGoals["GoalMeasure4"] = '';
        //        JsonGoals["GoalMeasure5"] = '';
        //        strtbl += JSON.stringify(JsonGoals) + ',';
        //        jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';
        //    });
        //    var resultEle = document.getElementById("json-result");
        //    resultEle.value = jsonstr;
        //    errorCV = SaveGoalsJSON(resultEle.value);
        //    resultEle.style.display = 'none';
        //}
        //else {
        //    errorCV = 1;
        //}

        //for (i = 1; i <= rowCountL; i++) {
        //    if (errorL == 0) {
        //        $lineNumber = $('#LLineNumber' + i).val();
        //        $competencyName = $('#LCompetencyName' + i).val();
        //        $competencyDesc = $('#LCompetencyDesc' + i).val();
        //        $LactualCriticalIncident = $('#LActualCriticalIncident' + i).val();
        //        $LSelfReview = $('#LSelfReview' + i).val();
        //        $LFinalScore = $('#LFinalScore' + i).val();

        //        errorL = SaveL($empId, $lineNumber, $jobLevel, 'L', $competencyName, $competencyDesc, $LactualCriticalIncident, $LSelfReview, $LFinalScore);
        //    }
        //    else {
        //        errorL = 1;
        //        break;
        //    }
        //}


        //if (errorL == 0) {
        //    var jsonstr = '';
        //    var JsonGoals = {};
        //    var strtbl = '';
        //    tableL.rows().every(function (rowIdx, tableLoop, rowLoop) {
        //        JsonGoals["EmpID"] = $empId;
        //        JsonGoals["LineNumber"] = 3000 + parseInt(rowIdx + 1);
        //        JsonGoals["goalType"] = 'L';
        //        JsonGoals["GoalDesc"] = ($('#LCompetencyName' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#LCompetencyName' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalMeasure"] = ($('#LCompetencyDesc' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#LCompetencyDesc' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalResult"] = ($('#LActualCriticalIncident' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#LActualCriticalIncident' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalStatus"] = ' ';
        //        JsonGoals["GoalRemarks"] = ' ';
        //        JsonGoals["CompDate"] = ' ';
        //        JsonGoals["GoalWeight"] = 0;
        //        JsonGoals["SelfRate"] = ($('#LSelfReview' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#LSelfReview' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["MgrRate"] = ($('#LFinalScore' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#LFinalScore' + parseInt(rowIdx + 1)).val();
        //        JsonGoals["GoalMeasure1"] = '';
        //        JsonGoals["GoalMeasure2"] = '';
        //        JsonGoals["GoalMeasure3"] = '';
        //        JsonGoals["GoalMeasure4"] = '';
        //        JsonGoals["GoalMeasure5"] = '';
        //        strtbl += JSON.stringify(JsonGoals) + ',';
        //        jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';

        //    });
        //    var resultEle = document.getElementById("json-result");
        //    resultEle.value = jsonstr;
        //    errorL = SaveGoalsJSON(resultEle.value);
        //    resultEle.style.display = 'none';
        //}
        //else {
        //    errorL = 1;
        //}

        $sec1Rate = parseFloat($('#tdGoalWeightedScore').text());
        /* $sec1CorpWeight = parseFloat($('#tdCorpGuide').text());*/
        $sec1CorpWeight = 0;
        $sec1DivWeight = parseFloat($('#tdDivGuide').text());
        $sec1DeptWeight = parseFloat($('#tdDeptGuide').text());
        $sec1IndWeight = parseFloat($('#tdIndGuide').text());
        $sec2Rate = parseFloat($('#tdCVWeightedScore').text());
        $sec3Rate = parseFloat($('#tdLWeightedScore').text());
        $pmrRate = $('#overallScore').val();
        $pmrRateText = $('#overallQualitativeRating').val();
        $PMRCommentsEMP = $('#txtEmployeeComments').val();
        $PMRCommentsMGR = $('#txtManagerComments').val();

        headerError = UpdateHeaderScores($empId, $sec1Rate, $sec1CorpWeight, $sec1DeptWeight, $sec1IndWeight, $sec2Rate, $sec3Rate, $pmrRate, $pmrRateText, $PMRCommentsEMP, $PMRCommentsMGR);
        if (errorGoals == 2) {
            swal({
                type: "error",
                text: "Please Check Corporate Goals Rating / Goal Description."
            });
        }
        else if (errorGoals == 0 && errorIDP == 0 && errorCV == 0 && errorL == 0 && headerError == 0) {
            swal({
                type: "success",
                text: "Goals, Competencies and IDP  have been successfully saved."
            });

            UpdatePMSStatusNoMail($empId, 'Saved');
            AddTrail('Saved PMR', localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
        }
        else {
            swal({
                type: "error",
                text: "Goals, Competencies and IDP are not saved properly. Please click save button again."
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

function AutoSavePMS(employeeId, pmrStatus, mailTo, mailCcArray, mailBody, mailSubject) {
    $prgCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
    $prgDiv = parseFloat($('#prgDiv').attr('aria-valuenow'));
    $prgDept = parseFloat($('#prgDept').attr('aria-valuenow'));
    $prgInd = parseFloat($('#prgInd').attr('aria-valuenow'));

    $corpGuide = parseInt($('#tdCorpGuide').text());
    $divGuide = parseFloat($('#tdDivGuide').text());
    $deptGuide = parseFloat($('#tdDeptGuide').text());
    $indGuide = parseInt($('#tdIndGuide').text());

    var tableGoals = $('#tblSection1').DataTable();
    var tableIDP = $('#tblSection4').DataTable();
    var tableCV = $('#tblSection2').DataTable();
    var tableL = $('#tblSection22').DataTable();

    var infoGoals = tableGoals.page.info();
    var infoIDP = tableIDP.page.info();
    var infoCV = tableCV.page.info();
    var infoL = tableL.page.info();

    var rowCountGoals = infoGoals.recordsTotal;
    var rowCountIDP = infoIDP.recordsTotal;
    var rowCountCV = infoCV.recordsTotal;
    //var rowCountL = infoL.recordsTotal;

    var errorGoals = 0;
    var errorIDP = 0;
    var errorCV = 0;
    var errorL = 0;
    var headerError = 0;
    $empId = CLDecrypt(localStorage.getItem("pms_empId"));
    $jobLevel = CLDecrypt(localStorage.getItem("pms_jobLevel"));

    idpcheck1 = $('#PerformanceExpectation1').val();
    idpcheck2 = $('#CompetencyFunctional1').val();
    idpcheck3 = $('#DevelopmentalActivity1').val();
    idpcheck4 = $('#ActivityDeadline1').val();

    if (($prgDiv == $divGuide && $prgDept == $deptGuide && $prgInd == $indGuide) && (idpcheck1 != '' && idpcheck2 != '' && idpcheck3 != '' && idpcheck4 != '')) {
        //for (i = 1; i <= rowCountGoals; i++) {
        //    if (errorGoals == 0) {
        //        $lineNumber = i + 5000;
        //        $goalType = $('#goalType' + i).val();
        //        $goalDesc = $('#GoalDesc' + i).val();
        //        $goalMeasure = $('#GoalMeasure' + i).val();
        //        $goalResult = $('#GoalResult' + i).val();
        //        $compDate = $('#CompDate' + i).val();
        //        $goalWeight = $('#GoalWeight' + i).val() / 100;
        //        $selfRate = 0;
        //        $mgrRate = $('#MgrRate' + i).val();

        //        if ($goalType != 'None') {
        //            errorGoals = SaveGoals($empId, $lineNumber, $jobLevel, $goalType, $goalDesc, $goalMeasure, $goalResult, $compDate, $goalWeight, $selfRate, $mgrRate, i, rowCountGoals);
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

        //for (i = 1; i <= rowCountCV; i++) {
        //    if (errorCV == 0) {
        //        $lineNumber = $('#CVLineNumber' + i).val();
        //        $competencyName = $('#CVCompetencyName' + i).val();
        //        $competencyDesc = $('#CVCompetencyDesc' + i).val();
        //        $LactualCriticalIncident = $('#CVActualCriticalIncident' + i).val();
        //        $LSelfReview = $('#CVSelfReview' + i).val();
        //        $LFinalScore = $('#CVFinalScore' + i).val();

        //        errorCV = SaveCV($empId, $lineNumber, $jobLevel, 'CV', $competencyName, $competencyDesc, $LactualCriticalIncident, $LSelfReview, $LFinalScore);
        //    }
        //    else {
        //        errorCV = 1;
        //        break;
        //    }
        //}

        //for (i = 1; i <= rowCountL; i++) {
        //    if (errorL == 0) {
        //        $lineNumber = $('#LLineNumber' + i).val();
        //        $competencyName = $('#LCompetencyName' + i).val();
        //        $competencyDesc = $('#LCompetencyDesc' + i).val();
        //        $CVactualCriticalIncident = $('#LActualCriticalIncident' + i).val();
        //        $CVSelfReview = $('#LSelfReview' + i).val();
        //        $CVFinalScore = $('#LFinalScore' + i).val();

        //        errorL = SaveL($empId, $lineNumber, $jobLevel, 'L', $competencyName, $competencyDesc, $CVactualCriticalIncident, $CVSelfReview, $CVFinalScore);
        //    }
        //    else {
        //        errorL = 1;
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
                JsonGoals["GoalMeasure"] = ($('#GoalMeasure' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalMeasure' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalResult"] = ($('#GoalResult' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#GoalResult' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalStatus"] = ' ';
                JsonGoals["GoalRemarks"] = ' ';
                JsonGoals["CompDate"] = ($('#CompDate' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CompDate' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalWeight"] = ($('#GoalWeight' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#GoalWeight' + parseInt(rowIdx + 1)).val() / 100;
                JsonGoals["SelfRate"] = 0;
                JsonGoals["MgrRate"] = ($('#MgrRate' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#MgrRate' + parseInt(rowIdx + 1)).val();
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
                JsonGoals["GoalStatus"] = ($('#idpStatus' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#idpStatus' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalRemarks"] = ($('#idpRemarks' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#idpRemarks' + parseInt(rowIdx + 1)).val();
                JsonGoals["CompDate"] = ($('#ActivityDeadline' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#ActivityDeadline' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalWeight"] = 0;
                JsonGoals["SelfRate"] = 0;
                JsonGoals["MgrRate"] = 0;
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

        if (errorCV == 0) {
            var jsonstr = '';
            var JsonGoals = {};
            var strtbl = '';
            tableCV.rows().every(function (rowIdx, tableLoop, rowLoop) {
                JsonGoals["EmpID"] = $empId;
                JsonGoals["LineNumber"] = 2000 + parseInt(rowIdx + 1);
                JsonGoals["goalType"] = 'CV';
                JsonGoals["GoalDesc"] = ($('#CVCompetencyName' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CVCompetencyName' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure"] = ($('#CVCompetencyDesc' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CVCompetencyDesc' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalResult"] = ($('#CVActualCriticalIncident' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#CVActualCriticalIncident' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalStatus"] = ' ';
                JsonGoals["GoalRemarks"] = ' ';
                JsonGoals["CompDate"] = ' ';
                JsonGoals["GoalWeight"] = 0;
                JsonGoals["SelfRate"] = ($('#CVSelfReview' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#CVSelfReview' + parseInt(rowIdx + 1)).val();
                JsonGoals["MgrRate"] = ($('#CVFinalScore' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#CVFinalScore' + parseInt(rowIdx + 1)).val();
                strtbl += JSON.stringify(JsonGoals) + ',';
                jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';
            });
            var resultEle = document.getElementById("json-result");
            resultEle.value = jsonstr;
            errorCV = SaveGoalsJSON(resultEle.value);
            resultEle.style.display = 'none';
        }
        else {
            errorCV = 1;
        }


        if (errorL == 0) {
            var jsonstr = '';
            var JsonGoals = {};
            var strtbl = '';
            tableL.rows().every(function (rowIdx, tableLoop, rowLoop) {
                JsonGoals["EmpID"] = $empId;
                JsonGoals["LineNumber"] = 3000 + parseInt(rowIdx + 1);
                JsonGoals["goalType"] = 'L';
                JsonGoals["GoalDesc"] = ($('#LCompetencyName' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#LCompetencyName' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalMeasure"] = ($('#LCompetencyDesc' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#LCompetencyDesc' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalResult"] = ($('#LActualCriticalIncident' + parseInt(rowIdx + 1)).val().length == 0) ? ' ' : $('#LActualCriticalIncident' + parseInt(rowIdx + 1)).val();
                JsonGoals["GoalStatus"] = ' ';
                JsonGoals["GoalRemarks"] = ' ';
                JsonGoals["CompDate"] = ' ';
                JsonGoals["GoalWeight"] = 0;
                JsonGoals["SelfRate"] = ($('#LSelfReview' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#LSelfReview' + parseInt(rowIdx + 1)).val();
                JsonGoals["MgrRate"] = ($('#LFinalScore' + parseInt(rowIdx + 1)).val().length == 0) ? 0 : $('#LFinalScore' + parseInt(rowIdx + 1)).val();
                strtbl += JSON.stringify(JsonGoals) + ',';
                jsonstr = '[' + strtbl.substring(0, strtbl.length - 1) + ']';

            });
            var resultEle = document.getElementById("json-result");
            resultEle.value = jsonstr;
            errorL = SaveGoalsJSON(resultEle.value);
            resultEle.style.display = 'none';
        }
        else {
            errorL = 1;
        }

        $sec1Rate = parseFloat($('#tdGoalWeightedScore').text());
        /*        $sec1CorpWeight = parseFloat($('#tdCorpGuide').text());*/
        $sec1CorpWeight = 0;
        $sec1DivWeight = parseFloat($('#tdDivGuide').text());
        $sec1DeptWeight = parseFloat($('#tdDeptGuide').text());
        $sec1IndWeight = parseFloat($('#tdIndGuide').text());
        $sec2Rate = parseFloat($('#tdCVWeightedScore').text());
        $sec3Rate = parseFloat($('#tdLWeightedScore').text());
        $pmrRate = $('#overallScore').val();
        $pmrRateText = $('#overallQualitativeRating').val();
        $PMRCommentsEMP = $('#txtEmployeeComments').val();
        $PMRCommentsMGR = $('#txtManagerComments').val();

        headerError = UpdateHeaderScores($empId, $sec1Rate, $sec1CorpWeight, $sec1DivWeight, $sec1DeptWeight, $sec1IndWeight, $sec2Rate, $sec3Rate, $pmrRate, $pmrRateText, $PMRCommentsEMP, $PMRCommentsMGR);

        if (errorGoals == 0 && errorIDP == 0 && errorCV == 0 && errorL == 0 && headerError == 0) {
            sendMail($mailTo, mailCcArray, $mailBody, $mailSubject);
            UpdatePMSStatus(employeeId, pmrStatus);
            AddTrail(pmrStatus, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
        }
        else {
            swal({
                type: "error",
                text: "Goals, Competencies and IDP are not saved properly. Please click save button again."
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

function InitTblSection1NotEditable(empId) {
    $('#tblSection1').DataTable().destroy();

    var position = CLDecrypt(localStorage.getItem("pms_appYear"));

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
                    scrollX: true,
                    scrollY: true,
                    scrollCollapse: false,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                        {
                            data: 'GoalType',
                            render: function (data, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === undefined) {
                                    var select = "<select  class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>"
                                }
                                else if (data == 'Corp') {
                                    var select = "<select  class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>"
                                }
                                else if (data == 'DivDept') {
                                    var select = "<select  class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept' selected>DivDept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>"
                                }
                                else {
                                    var select = "<select class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'selected>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View Measure</a>"
                                }
                                return select
                            },
                            width: "5%"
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
                            width: "25%"
                        },
                        {
                            data: "GoalMeasure",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "10%"
                        },
                        {
                            data: "GoalMeasure",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "10%"
                        },
                        {
                            data: "GoalMeasure",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "10%"
                        },
                        {
                            data: "GoalMeasure",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "10%"
                        },
                        {
                            data: "GoalMeasure",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "10%"
                        },
                        {
                            data: "GoalResult",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $('<textarea  class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea  class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "25%"
                        },
                        {
                            data: "CompDate",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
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
                            width: "5%"
                        },
                        {
                            data: "GoalWeight",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input readonly="readonly" type="text" value="0" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                                }
                                else {
                                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                                }

                                return select.prop("outerHTML");
                            },
                            width: "5%"
                        },
                        {
                            data: "SelfRate",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = 0;
                                    var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input  type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else {
                                    var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "5%",
                            "visible": false
                        },
                        {
                            data: "MgrRate",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = 0;
                                    var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                                }
                                else if (data === undefined) {
                                    var select = $('<input  type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                                }
                                else {
                                    var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "5%"
                        },

                        {
                            render: function (data, type, row, meta) {
                                var rowIndex = (meta.row) + 1;

                                return '<input type="text" class="form-control form-control-sm sec1td" id="WeightedScore' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly>'
                            },
                            width: "5%"
                        }
                    ],
                    drawCallback: function () {
                        $('#tblSection1').on('click', '.view-employee', function () {
                            var empId = $(this).data('employee-id');
                            var lineNumber = $(this).data('line-number');
                            $('#modalViewEmployee').modal('show');
                            $('#empId').text("Employee ID: " + empId);
                            $('#lineNumber').text("Line Number: " + lineNumber);                
                        });
                    }
                });

                //$('#tblViewEmployee').DataTable({
                //    scrollX: true,
                //    scrollY: "500px",
                //    scrollCollapse: true,
                //    paging: false,
                //    searching: false,
                //    sort: false,
                //    bInfo: false,
                //    data: myData.data,
                //    columns: [
                //        {
                //            data: 'GoalType',
                //            render: function (data, full, meta) {
                //                var rowIndex = (meta.row) + 1;
                //                if (data === undefined) {
                //                    var select = "<select  class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View</a>"
                //                }
                //                else if (data == 'Corp') {
                //                    var select = "<select  class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View</a>"
                //                }
                //                else if (data == 'DivDept') {
                //                    var select = "<select  class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept' selected>DivDept</option><option value ='Ind'>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View</a>"
                //                }
                //                else {
                //                    var select = "<select class='dropdown-rounded custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'selected>Ind</option></select><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a class='view-employee' data-employee-id='" + meta.EmpID + "' data-line-number='" + meta.LineNumber + "' href='#'><i class='fa fa-eye'></i> View</a>"
                //                }
                //                return select
                //            }
                //        },
                //        {
                //            data: "GoalDesc",
                //            render: function (data, type, full, meta) {
                //                var rowIndex = (meta.row) + 1;
                //                if (data === null) {
                //                    data = "";
                //                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                //                }
                //                else if (data === undefined) {
                //                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                //                }
                //                else {
                //                    data = data.replace(/["]/g, "");
                //                    var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                //                }
                //                return select.prop("outerHTML");
                //            }
                //        },
                //        //{
                //        //    data: "GoalMeasure",
                //        //    render: function (data, type, full, meta) {
                //        //        var rowIndex = (meta.row) + 1;
                //        //        if (data === null) {
                //        //            data = ""
                //        //            var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                //        //        }
                //        //        else if (data === undefined) {
                //        //            var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                //        //        }
                //        //        else {
                //        //            data = data.replace(/["]/g, "");
                //        //            var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                //        //        }
                //        //        return select.prop("outerHTML");
                //        //    },
                //        //    width: "25%"
                //        //},
                //        {
                //            data: "GoalResult",
                //            render: function (data, type, full, meta) {
                //                var rowIndex = (meta.row) + 1;
                //                if (data === null) {
                //                    data = "";
                //                    var select = $('<textarea  class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                //                }
                //                else if (data === undefined) {
                //                    var select = $('<textarea  class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                //                }
                //                else {
                //                    data = data.replace(/["]/g, "");
                //                    var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                //                }
                //                return select.prop("outerHTML");
                //            }
                //        },
                //        {
                //            data: "CompDate",
                //            render: function (data, type, full, meta) {
                //                var rowIndex = (meta.row) + 1;
                //                if (data === null) {
                //                    data = "";
                //                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                //                }
                //                else if (data === undefined) {
                //                    var select = $('<input readonly="readonly" type="text" value="" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                //                }
                //                else {
                //                    data = data.replace(/["]/g, "");
                //                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                //                }
                //                return select.prop("outerHTML");
                //            }
                //        },
                //        {
                //            data: "GoalWeight",
                //            render: function (data, type, full, meta) {
                //                var rowIndex = (meta.row) + 1;
                //                if (data === null) {
                //                    data = "";
                //                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                //                }
                //                else if (data === undefined) {
                //                    var select = $('<input readonly="readonly" type="text" value="0" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                //                }
                //                else {
                //                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;">');
                //                }

                //                return select.prop("outerHTML");
                //            }
                //        },
                //        {
                //            data: "SelfRate",
                //            render: function (data, type, full, meta) {
                //                var rowIndex = (meta.row) + 1;
                //                if (data === null) {
                //                    data = 0;
                //                    var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                //                }
                //                else if (data === undefined) {
                //                    var select = $('<input  type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                //                }
                //                else {
                //                    var select = $('<input  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                //                }
                //                return select.prop("outerHTML");
                //            }
                //        },
                //    ]
                //});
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

            WSSelfRateValidation(i, rowCount);
        }

        InitWSGoalWeightValidation(1, rowCount);

        $('.onlynumber').delimit({
            numbers: true,
            backSpace: true,
            dot: true
        });

        $('.onlynumber').on('focus', function () {
            this.select();

            if ($(this).val() == '') {
                $(this).val(0);
            }
        });

        $('.onlynumber').on('blur', function () {
            if ($(this).val() == '') {
                $(this).val(0);
            }
            var tableGoals = $('#tblSection1').DataTable();
            var infoGoals = tableGoals.page.info();
            var rowCountGoals = infoGoals.recordsTotal;
            InitWSGoalWeightValidation(1, rowCountGoals);
        });

        $('#tdDeptGuide').on('blur', function () {
            alert('test');
        });
    });
}

function InitIDPNotEditable(empId) {
    $('#tblSection4').DataTable().destroy();

    return $.ajax({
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
                            width: "350px"
                        },
                        {
                            data: "CompetencyFunctional",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                _rows = rowIndex;
                                if (data === null) {
                                    return "<select class='custom-select form-control-sm sec1td' disabled='disabled' id='CompetencyFunctional" + rowIndex + "' style='height: 12px;'></select>'";
                                }
                                else if (data === undefined) {
                                    return "<select class='custom-select form-control-sm sec1td' disabled='disabled' id='CompetencyFunctional" + rowIndex + "' style='height: 12px;'></select>'";
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    return "<select class='custom-select form-control-sm sec1td' disabled='disabled' id='CompetencyFunctional" + rowIndex + "' style='height: 12px;'></select>'";
                                }
                               /* return select.prop("outerHTML");*/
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
                                    var select = $("<select class='custom-select form-control-sm sec1td' disabled='disabled' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                                }
                                else if (data === undefined) {
                                    //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                                    var select = $("<select class='custom-select form-control-sm sec1td' disabled='disabled' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    //var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                                    var select = $("<select class='custom-select form-control-sm sec1td' disabled='disabled' id='DevelopmentalActivity" + rowIndex + "' style='height: 12px;'><option value ='Training & Workshop' selected>Training & Workshop</option><option value ='Coaching'>Coaching</option><option value ='Coaching'>Coaching</option><option value ='Job Shadowing'>Job Shadowing</option><option value ='Cross-Training'>Cross-Training</option><option value ='Project Involvement'>Project Involvement</option><option value ='Job Rotation'>Job Rotation</option><option value ='Job Expansion'>Job Expansion</option><option value ='Developmental Assignment'>Developmental Assignment</option><option value ='Certification'>Certification</option><option value ='Formal Education'>Formal Education</option></select>");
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
                                    var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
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
                            width: "60px"
                        },
                        {
                            data: "Status",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'Done') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done' selected>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'NotDone') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done'>Done</option><option value ='NotDone' selected>Not done</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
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
                            width: "350px"
                        }
                    ]
                });
            }
            else {
                $('#tblSection4').DataTable({
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.status,
                    columns: [
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }

                                return select.prop("outerHTML");
                            },
                            width: "350px"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "350px"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                else if (data === undefined) {
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="3" style="width:90%; color:black;"></textarea>');
                                }
                                return select.prop("outerHTML");
                            },
                            width: "350px"
                        },
                        {
                            data: myData.status,
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = ""
                                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else if (data === undefined) {
                                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }
                                else {
                                    data = data.replace(/["]/g, "");
                                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center;width:100%; color:black; padding-right:0px; padding-left:0px;">');
                                }

                                return select.prop("outerHTML");
                            },
                            width: "60px"
                        },
                        {
                            data: "Status",
                            render: function (data, type, full, meta) {
                                var rowIndex = (meta.row) + 1;
                                if (data === null) {
                                    data = "";
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data === undefined) {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'Done') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done' selected>Done</option><option value ='NotDone'>Not done</option></select>");
                                }
                                else if (data == 'NotDone') {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None'></option><option value ='Done'>Done</option><option value ='NotDone' selected>Not done</option></select>");
                                }
                                else {
                                    var select = $("<select class='custom-select form-control-sm sec1td' id='idpStatus" + rowIndex + "' style='height: 12px;'><option value='None' selected></option><option value ='Done'>Done</option><option value ='NotDone'>Not done</option></select>");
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

function GetComments(empId, evalYear) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetComments",
        data: JSON.stringify({ empId: CLDecrypt(empId), evalYear: CLDecrypt(evalYear) }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                $('#txtEmployeeComments').val(myData.data[0]["PMRCommentsEMP"]);
                $('#txtManagerComments').val(myData.data[0]["PMRCommentsMGR"]);
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function AddTrail(action, empId, loginName) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/AddTrail",
        data: JSON.stringify({ action: action, empId: CLDecrypt(empId), loginName: CLDecrypt(loginName) }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "0") {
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

function UpdatePMRSentDate(empId) {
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
                    type: 'error',
                    text: 'error updating approval date'
                });
            }

        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function GetApprovalDates(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetApprovalDates",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                if (myData.data[0]['PMRSentDate'] !== undefined && myData.data[0]['PMRSentDate'] !== null) {
                    $('#txtPMRSentDate').text('Date: ' + moment(myData.data[0]['PMRSentDate']).format('MM/DD/YYYY'));
                }
                else {
                    $('#txtPMRSentDate').text('Date: ');
                }

                if (myData.data[0]['App1DateOfApproval'] !== undefined && myData.data[0]['App1DateOfApproval'] !== null) {
                    $('#txtPMRApp1Date').text('Date: ' + moment(myData.data[0]['App1DateOfApproval']).format('MM/DD/YYYY'));
                }
                else {
                    $('#txtPMRApp1Date').text('Date: ');
                }

                if (myData.data[0]['App2DateOfApproval'] !== undefined && myData.data[0]['App2DateOfApproval'] !== null) {

                    $('#txtPMRApp2Date').text('Date: ' + moment(myData.data[0]['App2DateOfApproval']).format('MM/DD/YYYY'));
                }
                else {
                    $('#txtPMRApp2Date').text('Date: ');
                }
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function GetSignatureNames() {
    var fullName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
    $('#txtEmployeeNameSentDate').text('Employee: ' + fullName);
    $('#txtApproverNameApproveDate').text('Line Manager: ' + $('#txtNameLineManager1').val());
    $('#txtApprover2NameApproveDate').text('2nd Level/Line Manager: ' + $('#txtNameLineManager2').val());
}

function GetCoreLeadership(EvalYear, EmpId, rowCount) {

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

            for (var x = 1; x <= _rows; x++) {

                $.each(mydata.data, function (index, item) {
                    /*htmlString += '<option value="' + item["CompetencyName"] + '">' + item["CompetencyName"] + '</option>';*/
                    $('<option>').val(item["CompetencyName"]).text(item["CompetencyName"]).appendTo('#CompetencyFunctional' + rowCount);
                });
                $('<option>').val('Others').text('Others').appendTo('#CompetencyFunctional' + rowCount);
                //$('#idpCompFunc' + x).html('');
                //$('#idpCompFunc' + x).selectpicker('refresh');

                //$('#idpCompFunc' + x).append(htmlString);
                //$('#idpCompFunc' + x).selectpicker('refresh');
            }
        }, error: function (request, status, error) {
            //showToastMessage(request.responseText);
        },

    });
}

(function ($) {
    $.fn.autocomplete = function (dataArray, options) {
        // Default options
        var settings = $.extend({
            minLength: 1,      // Minimum characters before showing suggestions
            maxResults: 10,    // Maximum number of suggestions to show
            caseSensitive: false, // Case sensitive matching
            highlightMatch: true  // Highlight matching text
        }, options);

        return this.each(function () {
            var $input = $(this);
            var $container, $suggestions;
            var currentIndex = -1;

            // Initialize autocomplete
            init();

            function init() {
                // Wrap input in container if not already wrapped
                if (!$input.parent().hasClass('autocomplete-container')) {
                    $input.wrap('<div class="autocomplete-container"></div>');
                }

                $container = $input.parent('.autocomplete-container');

                // Create suggestions container
                $suggestions = $('<div class="autocomplete-suggestions"></div>');
                $container.append($suggestions);

                // Bind events
                bindEvents();
            }

            function bindEvents() {
                // Input event for real-time filtering
                $input.on('input', function () {
                    var value = $input.val().trim();

                    if (value.length >= settings.minLength) {
                        showSuggestions(value);
                    } else {
                        hideSuggestions();
                    }
                });

                // Keyboard navigation
                $input.on('keydown', function (e) {
                    var $visibleSuggestions = $suggestions.find('.autocomplete-suggestion:visible');

                    switch (e.keyCode) {
                        case 38: // Up arrow
                            e.preventDefault();
                            navigateUp($visibleSuggestions);
                            break;
                        case 40: // Down arrow
                            e.preventDefault();
                            navigateDown($visibleSuggestions);
                            break;
                        case 13: // Enter
                            e.preventDefault();
                            selectCurrentSuggestion();
                            break;
                        case 27: // Escape
                            hideSuggestions();
                            break;
                    }
                });

                // Click on suggestion
                $suggestions.on('click', '.autocomplete-suggestion', function () {
                    var value = $(this).text();
                    var newValue = '';
                    var newEmpName = '';
                    if (value.includes('-')) {
                        newValue = value.split('-')[0];
                        newEmpName = value.split('-')[1];
                        $('#txtEmployeeName').val(newEmpName.trim());
                    }
                    console.log(newValue.trim());
                    $input.val(newValue.trim());
                    hideSuggestions();
                    $input.trigger('autocomplete:select', [newValue.trim()]);
                });

                // Hide suggestions when clicking outside
                $(document).on('click', function (e) {
                    if (!$container.is(e.target) && $container.has(e.target).length === 0) {
                        hideSuggestions();
                    }
                });

                // Focus event
                $input.on('focus', function () {
                    var value = $input.val().trim();
                    if (value.length >= settings.minLength) {
                        showSuggestions(value);
                    }
                });
            }

            function showSuggestions(query) {
                var filteredData = filterData(query);

                if (filteredData.length > 0) {
                    renderSuggestions(filteredData, query);
                    $suggestions.show();
                } else {
                    hideSuggestions();
                }
            }

            function filterData(query) {
                var filtered = [];
                var searchQuery = settings.caseSensitive ? query : query.toLowerCase();

                for (var i = 0; i < dataArray.length && filtered.length < settings.maxResults; i++) {
                    var item = dataArray[i];
                    var searchItem = settings.caseSensitive ? item : item.toLowerCase();

                    if (searchItem.indexOf(searchQuery) !== -1) {
                        filtered.push(item);
                    }
                }

                return filtered;
            }

            function renderSuggestions(data, query) {
                $suggestions.empty();
                currentIndex = -1;

                data.forEach(function (item) {
                    var $suggestion = $('<div class="autocomplete-suggestion"></div>');

                    if (settings.highlightMatch) {
                        var highlightedText = highlightMatch(item, query);
                        $suggestion.html(highlightedText);
                    } else {
                        $suggestion.text(item);
                    }

                    $suggestions.append($suggestion);
                });
            }

            function highlightMatch(text, query) {
                if (!settings.caseSensitive) {
                    var regex = new RegExp('(' + escapeRegExp(query) + ')', 'gi');
                    return text.replace(regex, '<strong>$1</strong>');
                } else {
                    var regex = new RegExp('(' + escapeRegExp(query) + ')', 'g');
                    return text.replace(regex, '<strong>$1</strong>');
                }
            }

            function escapeRegExp(string) {
                return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            }

            function navigateUp($suggestions) {
                if ($suggestions.length > 0) {
                    currentIndex = currentIndex > 0 ? currentIndex - 1 : $suggestions.length - 1;
                    updateSelection($suggestions);
                }
            }

            function navigateDown($suggestions) {
                if ($suggestions.length > 0) {
                    currentIndex = currentIndex < $suggestions.length - 1 ? currentIndex + 1 : 0;
                    updateSelection($suggestions);
                }
            }

            function updateSelection($suggestions) {
                $suggestions.removeClass('selected');
                if (currentIndex >= 0) {
                    $suggestions.eq(currentIndex).addClass('selected');
                }
            }

            function selectCurrentSuggestion() {
                var $selected = $suggestions.find('.autocomplete-suggestion.selected');
                if ($selected.length > 0) {
                    var value = $selected.text();
                    $input.val(value);
                    hideSuggestions();
                    $input.trigger('autocomplete:select', [value]);
                }
            }

            function hideSuggestions() {
                $suggestions.hide();
                currentIndex = -1;
            }

            // Public method to update data
            $input.data('autocomplete-update', function (newData) {
                dataArray = newData;
            });
        });
    };
})(jQuery);