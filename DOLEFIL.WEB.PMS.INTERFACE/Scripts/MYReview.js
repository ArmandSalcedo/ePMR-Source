$(document).ready(function () {

 InitPms();
 $sendStatus = '';
 $isChanged = 0;
 $ApproverLoginName = '';

    AccessValidate();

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

            for (var x = 1; x <= _rows; x++) {

                $.each(mydata.data, function (index, item) {
                    if (item['dist_job'] == 'SUPERVISOR') {
                        if (item['dist_code'] == 'Div') {
                            $('#tdDivGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Dept') {
                            $('#tdDeptGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Ind') {
                            $('#tdIndGuide').text(item['dist_points'])
                        }
                    } else if (item['dist_job'] == 'SUPERINTENDENT') {
                        if (item['dist_code'] == 'Div') {
                            $('#tdDivGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Dept') {
                            $('#tdDeptGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Ind') {
                            $('#tdIndGuide').text(item['dist_points'])
                        }
                    } else if (item['dist_job'] == 'MANAGER') {
                        if (item['dist_code'] == 'Div') {
                            $('#tdDivGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Dept') {
                            $('#tdDeptGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Ind') {
                            $('#tdIndGuide').text(item['dist_points'])
                        }
                    } else if (item['dist_job'] == 'DIRECTOR') {
                        if (item['dist_code'] == 'DivDept') {
                            $('#tdDivDeptGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Ind') {
                            $('#tdIndGuideDirector').text(item['dist_points'])
                        }
                    } else {
                        if (item['dist_code'] == 'Div') {
                            $('#tdDivGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Dept') {
                            $('#tdDeptGuide').text(item['dist_points'])
                        } else if (item['dist_code'] == 'Ind') {
                            $('#tdIndGuide').text(item['dist_points'])
                        }
                    }
                });
            }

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
-----------------------------------------------------------------------------------
| This function follows security module checking if the user has rights to access |
| this page else redirects to access denied                                       |
| Uses local storage                                                              |
| reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
-----------------------------------------------------------------------------------
*/
function AccessValidate(){
    if(localStorage.getItem('pms_appYear') !== null && CLDecrypt(localStorage.getItem('pms_appYear')) == 'MY')
    {

        $(document).ajaxStart(function () {
            $("#loadingDiv").show();
        });

        $(document).ajaxStop(function () {
            setTimeout(function () {
                $("#loadingDiv").hide();
            }, 1000)
        });

        if(getParameterByName('appUser') === null && getParameterByName('stat') === null){
            var url = window.location.href;
            url = url + '&stat=1'
            window.location.href = url;
        }
        else{
         InitMidYear();
        }
    }
    else{
        window.location.href = "/Forms/accessdenied.aspx";
    }
}

/*
------------------------------------------------------------------------------------
| This functions initializes mid year review and runs the required functions       |
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/
function InitMidYear() {

   GetReviewInfo();
   GetApprovalDates(CLDecrypt(getParameterByName('empId')));

   $('#divGoalWeight').hide();

   $('#collapsiblemenu').collapse({
    toggle: true
});

   $('#collapsibleoptions').collapse({
    toggle: true
});

   $('#menubutton').on('click', function(){
    var isExpanded = $('#collapsiblemenu').attr("aria-expanded");

    if(isExpanded == "true"){
        $('#collapsiblemenu').collapse('hide');
        $('#collapsiblemenu').attr({"aria-expanded": "false"});
        $('#menuicon').toggleClass("down");
    }
    else{
        $('#collapsiblemenu').collapse('show');
        $('#collapsiblemenu').attr({"aria-expanded": "true"});
        $('#menuicon').toggleClass("down");
    }
});

   $('#optionsbutton').on('click', function(){
    var isExpanded = $('#collapsibleoptions').attr("aria-expanded");

    if(isExpanded == "true"){
        $('#collapsibleoptions').collapse('hide');
        $('#collapsibleoptions').attr({"aria-expanded": "false"});
        $('#optionsicon').toggleClass("down");
    }
    else{
        $('#collapsibleoptions').collapse('show');
        $('#collapsibleoptions').attr({"aria-expanded": "true"});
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

   $('#btnEmployeeHeader').on('click', function(){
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

   $('#btnSection4').on('click', function(){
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

   $('#btnSection5').on('click', function(){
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

   $('#txtPassword').keyup(function (e) {
    if (e.keyCode == 13) {
        $('#btnLogIn').click();
    }
});

   $('#txtUsername').keyup(function (e) {
    if (e.keyCode == 13) {
        $('#btnLogIn').click();
    }
});
   InitIDP(getParameterByName('empId'));
   InitHeader(getParameterByName('user'));

   $('#btnLogIn').click(function () {
    $username = $('#txtUsername').val();
    $password = $('#txtPassword').val();

    if ($username == "") {
        swal({
            type: "error",
            text: "Please input username."
        });
        $('#txtUsername').focus();
    }
    else if ($password == "") {
        swal({
            type: "error",
            text: "Please input password."
        });
        $('#txtPassword').focus();
    }
    else {
        CheckCredentials($username, $password);
    }
});

   $('#btnCancelEmail').on('click', function () {
    $('#emailModal').modal('hide');
});

   $('#btnSendEmail').on('click', function(){
    $employeeId = CLDecrypt(getParameterByName('empId'));
    $encryptedEmpId = getParameterByName('empId');
    $encryptedUsername = getParameterByName('user');
    $empName = $("#empName").val();
    $empEmail = $('#empEmail').val();
    $currentApproverName = $('#approverName').val();
    $currentApproverEmail = $('#approverEmail').val();
    $approverName = $("#nextApproverName").val();
    $approverEmail = $('#nextApproverEmail').val();
    $senderRemarks = $('#approverRemarks').val();
    $evalYear = $('#txtEvalYear').val();
    $url = GetReviewUrl();
    $pmrMonitoring = GetPMRMonitoringAddress();
    var HR = new Array()
    HR = GetHRAddress();

    if($sendStatus == 'SENDTOLINE2'){
       $mailSubject = "Mid Year - Goals for i" + $evalYear + " of " + $empName;
       $mailBody    = "Sent to Approver 2"+"<br><br>Dear Sir/Ma'am" + "<br> Please see the link of "+$empName + "'s performance evaluation for your comments and/or approval."
       + "<br><br>Link: " +$url +"empId=" + $encryptedEmpId +  "&user=" + $encryptedUsername + "&appUser="+ CLEncrypt($('#txtAdLineManager2').val())
       +"<br><br>Remarks: " + $senderRemarks +"<br>"+"<br><br> Regards,<br>" + $currentApproverEmail;
       $mailTo = $approverEmail;

       var mailCcArray = new Array($empEmail, $currentApproverEmail, $pmrMonitoring);
       sendMail($mailTo, mailCcArray, $mailBody, $mailSubject);
       SavePMS($employeeId, 'Sent2App2');
       UpdateApproveDateLine1($employeeId);
       AddTrail('Sent to line manager 2', '', $ApproverLoginName);
   }
   else if($sendStatus == 'SENDTORATEE'){
    $mailSubject = "Mid Year - Goals for i" + $evalYear + " of " + $empName;
    $mailBody = "Sent to Ratee"+"<br>" + "<br> Please revise your PMR and send back for our approval."
    +"<br><br>Remarks: " + $senderRemarks +"<br>"+"<br><br> Regards,<br>" + $currentApproverEmail;
    $mailTo = $empEmail;

    var mailCcArray = new Array($currentApproverEmail);
    sendMail($mailTo, mailCcArray, $mailBody, $mailSubject, $pmrMonitoring);
    SavePMS($employeeId, 'Sent2Ratee');
    ResetApprovalDates($employeeId);
    AddTrail('Sent to ratee', '', $ApproverLoginName);
}
else if($sendStatus == 'SENDTOHR'){
    $mailSubject = "Mid Year - Goals for i" + $evalYear + " of " + $empName;
    $mailBody = "Sent to HR"+"<br><br>Dear Sir/Ma'am" + "<br> I have attached the link of the approved performance evaluation of " + $empName
    + "<br><br>Link: " +$url +"empId=" + $encryptedEmpId +  "&user=" + $encryptedUsername
    +"<br><br> Regards,<br>" + $currentApproverEmail;
    $mailTo = HR[0];

    var mailCcArray = new Array($empEmail, $currentApproverEmail, HR[1], $pmrMonitoring);
    sendMail($mailTo, mailCcArray, $mailBody, $mailSubject);
    SavePMS($employeeId, 'Sent2HR');
    AddTrail('Sent to HR', '', $ApproverLoginName);

    if($('#txtNameLineManager2').val() != '' ){
        UpdateApproveDateLine2($employeeId);
    }
    else{
        UpdateApproveDateLine1($employeeId);
    }
}

$('#sendToRatee').hide();
$('#saveGoals').hide();
$('#sendToLine1').hide();
$('#sendToLine2').hide();
$('#sendToHr').hide();
});

   $('#emailModal').on('hidden.bs.modal', function () {
    $('#empName').val('');
    $('#empEmail').val('');
    $('#approverName').val('');
    $('#approverEmail').val('');
    $('#nextApproverEmail').val('');
    $('#approverRemarks').val('');
});

   $('#btnSendToRatee').on('click', function () {
    $empName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
    $empEmail = $('#txtEmail').val();
    $nextApproverName = $('#txtNameLineManager1').val();
    $nextApproverEmail = $('#txtEmailLineManager1').val();

    $('#empName').val($empName);
    $('#empEmail').val($empEmail);
    $('#approverName').val($nextApproverName);
    $('#approverEmail').val($nextApproverEmail);
    $('#currentApprover').show();

    $('#nextApprover').hide();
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
    if($('#txtNameLineManager2').val() != ''){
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
    }
    else{
        $empName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
        $empEmail = $('#txtEmail').val();
        $approverName = $('#txtNameLineManager1').val();
        $approverEmail = $('#txtEmailLineManager1').val();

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
    }
});

   $('#goalInfo').on('click', function () {
    $.dialog({
        icon: 'fa fa-info-circle',
        title: 'SECTION 1 - GOALS',
        content: "<div class=''This section is composed of four (4) columns. Columns I to IV must be filled out at the start of the Performance Management Cycle. Performance levels are operationally defined in Column II (as Performance Measures) to serve as basis for assigning a specific score. Weights in Column IV should add up to 100%." +
        "<br><b>Corporate Goals</b> - The first goals must be enlisted and given weight according to the assigned values per Job Level.  The goals are  pre-set by the Top Management after the Dolefil Strategic Plan and will therefore be incorporated in every Dolefil Employee's goals.<br>" +
        "<br><b>Division Objectives</b> - List 3 to 5 objectives that are critical and vital to the success of the business objectives and for which the division is accountable in the current year.  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the division and are aligned to Dolefil business objectives and results.<br>" +
        "<br><b>Individual Goals</b> - List 3 to 5 goals that the employee is accountable in the current year.  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the employee and align to Dolefil business objectives and results.",
        type: 'blue',
        columnClass: 'col-md-12',
        animationBounce: 2,
        typeAnimated: true,
    });
});

   $("#btnNavGoals").on("click", function (e) {
    e.preventDefault();
    $("#btnNavGoals").removeClass().addClass("nav-link active");
    $("#btnNavCompetencies").removeClass().addClass("nav-link");
    $("#btnNavSummary").removeClass().addClass("nav-link");
    $("#btnNavIdp").removeClass().addClass("nav-link");

    $('#divGoals').show();
    $('#divCompetencies').hide();
    $('#divIdp').hide();
    $('#divPerformanceSummary').hide();

    $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
})

   $("#btnNavCompetencies").on("click", function (e) {
    e.preventDefault();
    $("#btnNavGoals").removeClass().addClass("nav-link");
    $("#btnNavCompetencies").removeClass().addClass("nav-link active");
    $("#btnNavSummary").removeClass().addClass("nav-link");
    $("#btnNavIdp").removeClass().addClass("nav-link");

    $('#divGoals').hide();
    $('#divCompetencies').show();
    $('#divIdp').hide();
    $('#divPerformanceSummary').hide();

    $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
});

   $('#btnNavSummary').on('click', function (e) {
    e.preventDefault();
    $("#btnNavGoals").removeClass().addClass("nav-link");
    $("#btnNavCompetencies").removeClass().addClass("nav-link");
    $("#btnNavSummary").removeClass().addClass("nav-link active");
    $("#btnNavIdp").removeClass().addClass("nav-link");

    $('#divGoals').hide();
    $('#divCompetencies').hide();
    $('#divIdp').hide();
    $('#divPerformanceSummary').show();

    $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
});

   $("#btnNavIdp").on("click", function (e) {
    e.preventDefault();
    $("#btnNavGoals").removeClass().addClass("nav-link");
    $("#btnNavCompetencies").removeClass().addClass("nav-link");
    $("#btnNavSummary").removeClass().addClass("nav-link");
    $("#btnNavIdp").removeClass().addClass("nav-link active");

    $('#divGoals').hide();
    $('#divCompetencies').hide();
    $('#divIdp').show();
    $('#divPerformanceSummary').hide();

    $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
});

   $('#btnSaveGoals').on('click', function () {
       SavePMS();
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
        data: JSON.stringify({ adAccount: CLDecrypt(username)}),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {
                $('#noteApproverLogin').text('Note: Please login using your AD Account to review ' + myData.data[0]["LastName"]+
                    ', ' + myData.data[0]["FirstName"] + "'s" + ' PMR');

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
                    $('#headerCurrentApprover').hide();
                }
                else if ($pmsStatus == 'SAVED') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
                        "aria-valuenow": "10"
                    });
                    $('#txtPmsProgress').css('width', '10%');
                    $("#txtPmsProgress").text("10%");

                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#sendToRatee').hide();
                    $('#headerCurrentApprover').hide();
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
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#headerCurrentApprover').hide();
                }
                else if ($pmsStatus == 'SENT2APP1' && myData.data[0]["IDLineManager2"] == '') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-warning",
                        "aria-valuenow": "50"
                    });
                    $('#txtPmsProgress').css('width', '50%');
                    $("#txtPmsProgress").text("50%");

                    $('#sendToRatee').show();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').show();

                    $('#currentApproverName').val(myData.data[0]["LineManager"]);
                    $('#currentApproverEmail').val(myData.data[0]["LineManagerEmail"]);
                }
                else if ($pmsStatus == 'SENT2APP1' && myData.data[0]["IDLineManager2"] != '') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-warning",
                        "aria-valuenow": "50"
                    });
                    $('#txtPmsProgress').css('width', '50%');
                    $("#txtPmsProgress").text("50%");

                    $('#sendToRatee').show();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').show();
                    $('#sendToHr').hide();

                    $('#currentApproverName').val(myData.data[0]["LineManager"]);
                    $('#currentApproverEmail').val(myData.data[0]["LineManagerEmail"]);
                }
                else if ($pmsStatus == 'SENT2APP2') {
                    $("#txtPmsProgress").attr({
                        "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
                        "aria-valuenow": "75",
                    });
                    $('#txtPmsProgress').css('width', '75%');
                    $("#txtPmsProgress").text("75%");

                    $('#sendToRatee').show();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').show();

                    $('#currentApproverName').val(myData.data[0]["LineManager2"]);
                    $('#currentApproverEmail').val(myData.data[0]["LineManager2Email"]);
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

                    $('#headerCurrentApprover').hide();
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
    }).done(function(){
        GetSignatureNames();
        GetApprovalDates(CLDecrypt(getParameterByName('empId')));
        InitInstructions();

        $IDLineManager1 = $('#txtIdLineManager1').val();
        $IDLineManager2 = $('#txtIdLineManager2').val();

        if($IDLineManager1 != ""){
           GetLineManagerAd();
       }

       if($IDLineManager2 != ""){
        GetLineManager2Ad();
        }

    if(getParameterByName('stat') == 1){
        $('#statusMessage').show();

        if($('#txtPmsStatus').val().toUpperCase() == 'SENT2APP2'){
            $('#txtStatusMessage').text('Note: PMR has been sent to Line Manager 2.');
            $('#txtStatusMessage').css("font-weight","Bold");
        }
        else if($('#txtPmsStatus').val().toUpperCase() == 'SENT2RATEE'){
            $('#txtStatusMessage').text('Note: PMR has been sent to Ratee.');
            $('#txtStatusMessage').css("font-weight","Bold");
        }
        else if($('#txtPmsStatus').val().toUpperCase() == 'SENT2HR'){
            $('#txtStatusMessage').text('Note: PMR has been sent to HR.');
            $('#txtStatusMessage').css("font-weight","Bold");
            $('#statusMessage').show();
        }
        else{
            $('#txtStatusMessage').text('Note: PMR is not sent yet');
            $('#txtStatusMessage').css("font-weight","Bold");
            $('#statusMessage').show();
        }

        $('#approverLogin').modal('hide');
        $('#sendToRatee').hide();
        $('#saveGoals').hide();
        $('#sendToLine1').hide();
        $('#sendToLine2').hide();
        $('#sendToHr').hide();
    }
    else{
        if($('#txtPmsStatus').val().toUpperCase() == 'SENT2HR'){
            $('#txtStatusMessage').text('Note: PMR has been sent to HR.');
            $('#txtStatusMessage').css("font-weight","Bold");
            $('#statusMessage').show();

            $('#approverLogin').modal('hide');
            $('#sendToRatee').hide();
            $('#saveGoals').hide();
            $('#sendToLine1').hide();
            $('#sendToLine2').hide();
            $('#sendToHr').hide();
        }
        else{
            $('#approverLogin').modal({
                backdrop: 'static',
                keyboard: false
            });
        }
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
        data: JSON.stringify({ empId: CLDecrypt(empId)}),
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
                            if (data === null) {
                                data = ""
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "300px"
                    },
                    {
                        data: "DevelopmentalActivity",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "300px"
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
                                var select = $('<input readonly="readonly" type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="text-align:center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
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
                            var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
                        }
                        else if (data === undefined) {
                            var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;"></textarea>');
                        }
                        else {
                            data = data.replace(/["]/g, "");
                            var select = $('<textarea readonly="readonly" class="form-control form-control-sm sec1td" id="idpRemarks' + rowIndex + '" rows="4" style="width:90%; color:black;">' + data + '</textarea>');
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
| This validates the desired goal weight distribution    |
| based on job level                                     |
----------------------------------------------------------
*/
function InitTblSection1Validation() {
    $jobLevel = $('#txtJobLevel').val();

    if ($jobLevel == 'SUPERVISOR') {
        //$('#tdCorpGuide').text('30');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }

    if ($jobLevel == 'SUPERINTENDENT') {
        //$('#tdCorpGuide').text('30');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }
    else if ($jobLevel == 'MANAGER') {
        //$('#tdCorpGuide').text('40');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }
    else if ($jobLevel == 'DIRECTOR') {
        //$('#tdCorpGuide').text('50');
        $('#tdDivDeptGuide').text('45');
        $('#tdIndGuide').text('45');
    }

    InitTblSection1(getParameterByName('empId'));
}

/*
---------------------------------------------------------------------------
| Initializes WSgoalWeightValidation function so that it runs on page load|
---------------------------------------------------------------------------
*/
function InitWSGoalWeightValidation(rowIndex, totalRow) {
    var weightValue;
    var progressValue;
    //var corpGuide = parseInt($('#tdCorpGuide').text());
    var corpGuide = 0;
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
                else if((existingWeightCorp + weightValue) == corpGuide){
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
            else if((existingWeightDivDept + weightValue) == divDeptGuide){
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
            else if((existingWeightInd + weightValue) == indGuide){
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
    }
}

/*
----------------------------------------------------------
| This function initializes goal type combo box          |
| that on blur(when user removes focus on textbox) it    |
| validates the goal distribution & calculates score     |
----------------------------------------------------------
*/
function WSGoalTypeValidation(rowIndex, totalRow) {
    $('#goalStatus' + rowIndex).on('focus', function(){
        previousValue = $(this).val();
    }).on('change', function(){
        $(this).val(previousValue);
    });

    $('#goalType' + rowIndex).on('focus', function(){
        previousValue = $(this).val();
    }).on('change', function(){
        $(this).val(previousValue);
    });
}

/*
----------------------------------------------------------
| This function validates idp status that it cannot be   |
| change, it reverts to its original value when changed  |
----------------------------------------------------------
*/
function IdpStatusValidation(){
    var tableIDP = $('#tblSection4').DataTable();
    var infoIDP = tableIDP.page.info();
    var rowCountIDP     = infoIDP.recordsTotal;

    for(var i = 1; i <= rowCountIDP; i++){
        $('#idpStatus' + i).on('focus', function(){
            previousValue = $(this).val();
        }).on('change', function(){
            $(this).val(previousValue);
        });
    }
}

/*
----------------------------------------------------------
| This function gets the parameter value from the url    |
----------------------------------------------------------
*/
function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, "\\$&");
    var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
    results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, " "));
}

/*
----------------------------------------------------------
| This function sends email                              |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function sendMail(mailTo, mailCc, mailBody, mailSubject, mailParam){
 $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/msgsend",
    data: JSON.stringify({ tomail: mailTo, ccmail: mailCc, body: mailBody, subject: mailSubject }),
    contentType: "application/json; charset=utf-8",
    async:false,
    dataType: "json",
    success: function (data) {
        var myData = JSON.parse(data.d);
        if(myData == '1'){
        }else{
            swal({
                type:'error',
                text:'There was an error in sending PMS, please try again.'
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
function GetLineManagerAd(){
    var IDLineManager = $('#txtIdLineManager1').val();
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        data: JSON.stringify({ empId: IDLineManager}),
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
function GetLineManager2Ad(){
    var IDLineManager2 = $('#txtIdLineManager2').val();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        data: JSON.stringify({ empId: IDLineManager2}),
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
function UpdatePMSStatus(empId, pmsStatus){
    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/UpdatePMRStatus",
        data: JSON.stringify({empId: empId, pmsStatus: pmsStatus}),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
            }
            else{
                swal({
                    type:"error",
                    text:"An error occured, please try again"
                });
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    }).done(function(){
        swal({
            text: 'PMR has been successfully sent!',
            type: 'success',
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Ok'
        }).then(function () {
            var url = window.location.href;
            url = url + '&stat=1'
            window.location.href = url;
        });
    });
}

/*
----------------------------------------------------------
| This function saves pmr                                |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function SavePMS(empId, pmsStatus){
    $prgCorp = parseInt($('#prgCorp').attr('aria-valuenow'));
    $prgDivDept = parseInt($('#prgDivDept').attr('aria-valuenow'));
    $prgInd = parseInt($('#prgInd').attr('aria-valuenow'));

    //$corpGuide = parseFloat($('#tdCorpGuide').text());
    $corpGuide = 0;
    $divdeptGuide = parseFloat($('#tdDivDeptGuide').text());
    $indGuide = parseFloat($('#tdIndGuide').text());

    var tableGoals = $('#tblSection1').DataTable();
    var tableIDP = $('#tblSection4').DataTable();

    var infoGoals = tableGoals.page.info();
    var infoIDP = tableIDP.page.info();

    var rowCountGoals   = infoGoals.recordsTotal;
    var rowCountIDP     = infoIDP.recordsTotal;

    var errorGoals = 0;
    var errorIDP = 0;

    $empId = getParameterByName('empId');
    $jobLevel = $('#txtJobLevel').val();

    //$prgCorp == $corpGuide && 
    if ($prgDivDept == $divdeptGuide && $prgInd == $indGuide) {
        for (i = 1; i <= rowCountGoals; i++) {
            if (errorGoals == 0) {
                $lineNumber = i + 5000;
                $goalType = $('#goalType' + i).val();
                $goalDesc = $('#GoalDesc' + i).val();
                $goalMeasure = $('#GoalMeasure' + i).val();
                $compDate = $('#CompDate' + i).val();
                $goalWeight = $('#GoalWeight' + i).val() / 100;
                $goalStatus = $('#goalStatus' + i).val();
                $goalRemarks = $('#goalRemarks'+ i).val();

                if ($goalType != 'None') {
                    errorGoals = SaveGoals($empId, $lineNumber, $jobLevel, $goalType, $goalDesc, $goalMeasure, '', $compDate, $goalWeight, $goalStatus, $goalRemarks, i, rowCountGoals);
                }
            }
            else {
                errorGoals = 1;
                break;
            }
        }

        for (i = 1; i <= rowCountIDP; i++) {
            if (errorIDP == 0) {
                $lineNumber = i + 4000;
                $PerformanceExpectation = $('#PerformanceExpectation' + i).val();
                $CompetencyFunctional = $('#CompetencyFunctional' + i).val();
                $DevelopmentalActivity = $('#DevelopmentalActivity' + i).val();
                $ActivityDeadline = $('#ActivityDeadline' + i).val();
                $idpStatus = $('#idpStatus'+ i).val();
                $idpRemarks = $('#idpRemarks' + i).val();

                errorIDP = SaveIDP($empId, $lineNumber, $jobLevel, $PerformanceExpectation, $CompetencyFunctional, $DevelopmentalActivity, $ActivityDeadline, $idpStatus, $idpRemarks);
            }
            else {
                errorIDP = 1;
                break;
            }
        }
    }
    else {
        swal({
            type: "error",
            text: "Please check goal weight distribution."
        });
    }

    UpdatePMSStatus(empId, pmsStatus);
}

/*
----------------------------------------------------------
| This function logs a certain action to activity logs   |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function AddTrail(action, empId, loginName){
   $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/AddTrail",
    data: JSON.stringify({ action: action, empId: empId, loginName: loginName}),
    contentType: "application/json; charset=utf-8",
    dataType: "json",
    success: function (data) {
        var myData = JSON.parse(data.d);
        if (myData.err == "1") {
            swal({
                type:'error',
                text:'error logging action'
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
| This function checks if the credentials                |
| of the approver is valid.                              |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function CheckCredentials(username, password) {
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/checkAD",
        data: JSON.stringify({username: username, password: password}),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            var appUser = CLDecrypt(getParameterByName('appUser'));
            if (myData["success"] == true) {
                if(appUser.toUpperCase() == username.toUpperCase()){
                    $pmsStatus = $('#txtPmsStatus').val();
                    $line1Username = $('#txtAdLineManager1').val();
                    $line2Username = $('#txtAdLineManager2').val();

                    if($pmsStatus == 'Sent2App1'){
                        if($line1Username.toUpperCase() == appUser.toUpperCase()){
                            $ApproverLoginName = appUser;
                            $('#approverLogin').modal('hide');
                            swal({
                                type: "success",
                                text: "Logged in successfully"
                            });
                        }
                        else{
                            var url = window.location.href;
                            url = url + '&stat=1'
                            window.location.href = url;
                        }
                    }
                    else if($pmsStatus == 'Sent2App2'){
                     if($line2Username.toUpperCase() == appUser.toUpperCase()){
                        $ApproverLoginName = appUser;
                        $('#approverLogin').modal('hide');
                        swal({
                            type: "success",
                            text: "Logged in successfully"
                        });
                        AddTrail('Logged in as approver', '',$ApproverLoginName);
                    }
                    else{
                        var url = window.location.href;
                        url = url + '&stat=1'
                        window.location.href = url;
                    }
                }
                else if($pmsStatus == 'Sent2Ratee'){
                    var url = window.location.href;
                    url = url + '&stat=1'
                    window.location.href = url;
                }
            }
            else{
                swal({
                    type: "error",
                    text: "Logged in account is not the current approver"
                });
            }
        }
        else {
           CheckCredentialsNoAD(username, password);
       }
   },
   error: function (request,status,error) {
    alert(request.responseText);
}
}).done(function(){
});
}

/*
----------------------------------------------------------
| This function checks if the credentials                |
| of the approver is valid for non-ad approvers          |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
| This function deprecated other method is used for      |
| approvers with no ad.                                  |
----------------------------------------------------------
*/
function CheckCredentialsNoAD(username, password){
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/CheckCredentialsNoAD",
        data: JSON.stringify({username: username, password: CLEncrypt(password)}),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData == "1") {
                var appUser = CLDecrypt(getParameterByName('appUser'));
                var adAccount = GetAd(username);

                if(appUser.toUpperCase() == adAccount.toUpperCase()){
                    $pmsStatus = $('#txtPmsStatus').val();
                    $line1Username = $('#txtAdLineManager1').val();
                    $line2Username = $('#txtAdLineManager2').val();

                    if($pmsStatus == 'Sent2App1'){
                        if($line1Username.toUpperCase() == appUser.toUpperCase()){
                            $ApproverLoginName = appUser;
                            $('#approverLogin').modal('hide');
                            swal({
                                type: "success",
                                text: "Logged in successfully"
                            });
                        }
                        else{
                            var url = window.location.href;
                            url = url + '&stat=1'
                            window.location.href = url;
                        }
                    }
                    else if($pmsStatus == 'Sent2App2'){
                     if($line2Username.toUpperCase() == appUser.toUpperCase()){
                        $ApproverLoginName = appUser;
                        $('#approverLogin').modal('hide');
                        swal({
                            type: "success",
                            text: "Logged in successfully"
                        });
                        AddTrail('Logged in as approver', '',$ApproverLoginName);
                    }
                    else{
                        var url = window.location.href;
                        url = url + '&stat=1'
                        window.location.href = url;
                    }
                }
                else if($pmsStatus == 'Sent2Ratee'){
                    var url = window.location.href;
                    url = url + '&stat=1'
                    window.location.href = url;
                }
            }
            else{
                swal({
                    type: "error",
                    text: "Logged in account is not the current approver"
                });
            }
        }
        else {
            swal({
                type: 'error',
                text: 'Credentials are incorrrect, please try again.'
            })
            $('#txtUsername').val('');
            $('#txtPassword').val('');
        }
    },
    error: function (request,status,error) {
        alert(request.responseText);
    }
});
}

/*
----------------------------------------------------------
| This function gets the generated ad account for        |
| non-ad users                                           |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
| This function deprecated other method is used for      |
| approvers with no ad.                                  |
----------------------------------------------------------
*/
function GetAd(username){
    var adAccount;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        data: JSON.stringify({ empId: username}),
        async: false,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            adAccount = myData.data[0]['ADAccount'];
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
    return adAccount;
}

/*
----------------------------------------------------------
| This function initializes instructions                 |
| non-ad users                                           |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function GetReviewInfo(){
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
function GetReviewUrl(){
    var url;

    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/GetReviewUrl",
        data: JSON.stringify({ appYear: 'MY' }),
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
----------------------------------------------------------
| This function initializes instructions                 |
| Reference: https://jquery.com/                         |
----------------------------------------------------------
*/
function InitInstructions(){
    $section1paragraph = "This section is composed of four (4) columns. Columns I to IV must be filled out at the start of the Performance Management Cycle. Performance levels are operationally defined in Column II (as Performance Measures) to serve as basis for assigning a specific score. Weights in Column IV should add up to 100%.<br>"
    + "<br>" + "<b>Corporate Goals</b> - The first goals must be enlisted and given weight according to the assigned values per Job Level.  The goals are  pre-set by the Top Management after the Dolefil Strategic Plan and will therefore be incorporated in every Dolefil Employee's goals."

    + "<br>" + "<b>Division Objectives</b> -   List 3 - 5 objectives that are critical and vital to the success of the business objectives and for which the division is accountable in i" + $('#txtEvalYear').val() + ".  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the division and are aligned to Dolefil business objectives and results."

    + "<br>" + "<b>Individual</b> - List 3 - 5 goals that the employee is accountable in i" + $('#txtEvalYear').val() + ".  This should include weighing, specific target dates for completion and the target results.  Manager and employee should ensure that objectives defined are the most critical annual objectives for the employee and align to Dolefil business objectives and results. <br><br>";

    $section2paragraph = "This section is used to document the Performance expectations against the Core Values, Core Competencies and Leadership Competencies.  Employee and line manager should collectively define the expected results and/or behaviours for each of the competencies.  Line Manager and employee should update the competencies at the first half of the year and as needed throughout the year. Competencies in this sheet will be supported by Critical Incident/s (CIs). CIs describe when, where, and how an employee has exhibited a particular competency. CIs are classified into Positive and Negative Critical Incidents. <br><br>";
    $section3paragraph = "In order to determine the Employee’s overall performance rating, please accomplish each SECTION SCORESHEET. Kindly refer to the previous pages and transfer the values to the tables below in order to complete this final section. The formula for obtaining weighted scores is as follows: Score x Weight = Weighted Score; add all Weighted Scores to arrive at the Overall Score.";
    $section4paragraph = "Document specific training and development requirements and/or activities (developmental assignment, projects, knowledge, skills and behaviors) discussed and agreed with your Line Manager at the start of the year that would directly support achievement of set performance goals/objectives, as well as support opportunities for Employee to realize full potential.";
    $section5paragraph = "Guideline for setting objectives: Specific Objectives should be set using the SMART criteria <br> "
    + "<b>Specific:</b> Objectives should be specific and clear not vague and general. Specific objectives should include verb acting on a noun that specifies what will be done and identifies end results."
    +" <br> <b>Measurable:</b> Objectives must be measurable both at the beginning and at the end of the period. Measures are related to the standards applicable to the objective and the job. "
    + "<br> <b>Attainable:</b> Objectives must be challenging, stretched but achievable and realistic by due date. Easy or too difficult objectives are de-motivating and detrimental for the company. Observation and knowledge of capability, drive and motivation, past achievements, external requirements, demands of the situation, among others are used to evaluate and set stretch objectives."
    + "<br> <b>Relevant:</b> Objectives must be relevant and aligned towards achievement of set business objectives for the year."
    + "Time Bounded: all objectives need to have a deadline.";   

    $('#section1Instruction').html($section5paragraph);
    $('#section2Instruction').html($section2paragraph);
    $('#section3Instruction').html($section3paragraph);
    $('#section4Instruction').html($section4paragraph);
}

/*
------------------------------------------------------------
| This function updates approval date for 1st line approver|
| Uses ajax                                                |
| Reference: https://jquery.com/                           |
------------------------------------------------------------
*/
function UpdateApproveDateLine1(empId){
    $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/UpdateApprovalDateLine1",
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
------------------------------------------------------------
| This function updates approval date for 2nd line approver|
| Uses ajax                                                |
| Reference: https://jquery.com/                           |
------------------------------------------------------------
*/
function UpdateApproveDateLine2(empId){
    $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/UpdateApprovalDateLine2",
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
------------------------------------------------------------
| This function resets approval dates when sent2ratee      |
| Uses ajax                                                |
| Reference: https://jquery.com/                           |
------------------------------------------------------------
*/
function ResetApprovalDates(empId){
    $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/ResetApprovalDates",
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
------------------------------------------------------------
| This function gets approval dates                        |
| Uses ajax                                                |
| Reference: https://jquery.com/                           |
------------------------------------------------------------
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
                 $('#txtPMRSentDate').text('');
            }

            if(myData.data[0]['App1DateOfApproval'] !== undefined && myData.data[0]['App1DateOfApproval'] !== null){
                $('#txtPMRApp1Date').text('Date: ' + moment(myData.data[0]['App1DateOfApproval']).format('MM/DD/YYYY'));
            }
            else{
                 $('#txtPMRApp1Date').text('');
            }
            
            if(myData.data[0]['App2DateOfApproval'] !== undefined && myData.data[0]['App2DateOfApproval'] !== null){

                $('#txtPMRApp2Date').text('Date: ' + moment(myData.data[0]['App2DateOfApproval']).format('MM/DD/YYYY'));
            }
            else{
                $('#txtPMRApp2Date').text('');
            }
        }
    },
    error: function (request, status, error) {
        alert(request.responseText);
    }
    });
}

/*
------------------------------------------------------------
| This function gets signature names                       |
------------------------------------------------------------
*/
function GetSignatureNames(){
    var fullName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
    $('#txtEmployeeNameSentDate').text('Employee: ' + fullName);
    $('#txtApproverNameApproveDate').text('Line Manager: ' + $('#txtNameLineManager1').val());
    $('#txtApprover2NameApproveDate').text('2nd Level/Line Manager: ' + $('#txtNameLineManager2').val());
}