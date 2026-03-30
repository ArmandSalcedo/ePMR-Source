$(document).ready(function () {

    InitPms();
    $sendStatus = '';
    $isChanged = 0;
    $ApproverLoginName = '';
    $isSuccess = 0;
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
    if(localStorage.getItem('pms_appYear') !== null && CLDecrypt(localStorage.getItem('pms_appYear')) == 'CY'){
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
                InitSection1();
            }
    }
    else{
        window.location.href = "/Forms/accessdenied.aspx";
    }
}

/*
------------------------------------------------------------------------------------
| This functions initializes closing year review and runs the required functions   |
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/
function InitSection1() {

    GetReviewInfo();
    
   // $('#divGoalWeight').hide();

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

    $('#goalInfo').hide();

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
    InitTblSection2(getParameterByName('empId'));

    InitHeader(getParameterByName('user'));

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

    $('#btnDivGoals').on('click', function () {
        goToByScroll('divGoals');
    });

    $('#btnDivCompetencies').on('click', function () {
        goToByScroll('divCompetencies');
    });

    $('#btnDivIdp').on('click', function () {
        goToByScroll('divIdp');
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
         $mailSubject = "Goals for i" + $evalYear + " of " + $empName;
         $mailBody    = "Sent to Approver 2"+"<br><br>Dear Sir/Ma'am" + "<br><br> Please see the link of "+$empName + "'s performance evaluation for your comments and/or approval."
         + "<br><br>Link: " + $url +"empId=" + $encryptedEmpId +  "&user=" + $encryptedUsername + "&appUser="+ CLEncrypt($('#txtAdLineManager2').val())
         +"<br><br>Remarks: " + $senderRemarks +"<br>"+"<br><br> Regards,<br>" + $currentApproverEmail;
         $mailTo = $approverEmail;

         var mailCcArray = new Array($empEmail, $currentApproverEmail, $pmrMonitoring);
         sendMail($mailTo, mailCcArray, $mailBody, $mailSubject);
         SavePMS($employeeId, 'Sent2App2');
         UpdateApproveDateLine1($employeeId);
         setTimeout(function () {
            if ($isSuccess == 1) {
                sendMail($mailTo, mailCcArray, $mailBody, $mailSubject);
            }
         }, 3000);
         AddTrail('Sent to line manager 2', '', $ApproverLoginName);
     }
     else if($sendStatus == 'SENDTORATEE'){
        $mailSubject = "Goals for i" + $evalYear + " of " + $empName;
        $mailBody = "Sent to Ratee"+"<br>" + "<br> Please revise your PMR and send back for our approval."
        +"<br><br>Remarks: " + $senderRemarks +"<br>"+"<br><br> Regards,<br>" + $currentApproverEmail;
        $mailTo = $empEmail;

        var mailCcArray = new Array($currentApproverEmail, $pmrMonitoring);
        ResetApprovalDates($employeeId);
        SavePMS($employeeId, 'Sent2Ratee');
        setTimeout(function () {
            if ($isSuccess == 1) {
                sendMail($mailTo, mailCcArray, $mailBody, $mailSubject);
            }
        }, 3000);

        if($('#txtPmsStatus').val().toUpperCase() == 'SENT2APP1'){
            AddTrail('Sent to ratee', '', $ApproverLoginName);
        }
        else if($('#txtPmsStatus').val().toUpperCase() == 'SENT2APP2'){
            AddTrail('Sent to ratee', '', $ApproverLoginName);
        }
    }
    else if($sendStatus == 'SENDTOHR'){
        $mailSubject = "Goals for i" + $evalYear + " of " + $empName;
        $mailBody = "Sent to HR"+"<br><br>Dear Sir/Ma'am" + "<br> I have attached the link of the approved performance evaluation of " + $empName
        +" <br>My comments as well as the ratees' are in the document. "
        + "<br><br>Link: " +$url +"empId=" + $encryptedEmpId +  "&user=" + $encryptedUsername
        +"<br><br> Regards,<br>" + $currentApproverEmail;
        $mailTo = HR[0];

        var mailCcArray = new Array($empEmail,$currentApproverEmail, HR[1], $pmrMonitoring);
       
        SavePMS($employeeId, 'Sent2HR');
        setTimeout(function () {
            if ($isSuccess == 1) {
                sendMail($mailTo, mailCcArray, $mailBody, $mailSubject);
            }
        }, 3000);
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

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection1').on('click', function(){
        $('#pmrHeader').hide();
        $('#divGoals').show();
        $('#divCompetencies').hide();
        $('#divIdp').hide();
        $('#divPerformanceSummary').hide();

        $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection2').on('click', function(){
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

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    $('#btnSection3').on('click', function(){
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

        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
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
                $('#txtEmployeeName').html('<u><b>'+ myData.data[0]["LastName"] +", " + myData.data[0]["FirstName"] +'</b></u>');
                $('#txtLineManager1Name').html('<u><b>'+ myData.data[0]["LineManager"] +'</b></u>');
                if(myData.data[0]["LineManager2"] == ''){
                    $('#txtLineManager2Name').html('<u><b>' + myData.data[0]["LineManager"] + '</b></u>');
                }
                else{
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

        $IDLineManager1 = $('#txtIdLineManager1').val();
        $IDLineManager2 = $('#txtIdLineManager2').val();

        if($IDLineManager1 != ""){
         GetLineManagerAd()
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

    GetComments(getParameterByName('empId'), $('#txtEvalYear').val());
    InitInstructions();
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
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === undefined) {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' readonly='readonly' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select><br><a href=''><i class='fa fa-eye'></i> View</a>");
                            }
                            else if (data == 'Corp') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' readonly='readonly' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select><br><a href=''><i class='fa fa-eye'></i> View</a>");
                            }
                            else if (data == 'DivDept') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' readonly='readonly' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept' selected>DivDept</option><option value ='Ind'>Ind</option></select><br><a href=''><i class='fa fa-eye'></i> View</a>");
                            }
                            else {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' readonly='readonly' style='height:13px;'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'selected>Ind</option></select><br><a href=''><i class='fa fa-eye'></i> View</a>");
                            }
                            return select.prop("outerHTML");
                        },
                        width: "5%"
                    },
                    {
                        data: "GoalDesc",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalDesc' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalMeasure' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "25%"
                    },
                    {
                        data: "GoalResult",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "";
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="GoalResult' + rowIndex + '" rows="4" style="width:90%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="width:100%; color:black; text-align: center; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="width:100%; color:black; text-align: center; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="CompDate' + rowIndex + '" style="width:100%; color:black; text-align: center; padding-right:0px; padding-left:0px;" readonly="readonly">');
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
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="float:right; font-weight:bold; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="float:right; font-weight:bold; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else {
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="GoalWeight' + rowIndex + '" style="float:right; font-weight:bold; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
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
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else {
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="float:right; font-weight:bold; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "5%",
                        visible: false
                    },
                    {
                        data: "MgrRate",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = 0;
                                var select = $('<input readonly="readonly"  type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                            }
                            else if (data === undefined) {
                                var select = $('<input readonly="readonly" type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" >');
                            }
                            else {
                                var select = $('<input readonly="readonly" type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right; font-weight:bold; font-size:15px; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;">');
                            }
                            return select.prop("outerHTML");
                        },
                        width: "5%"
                    },

                    {
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;

                            return '<input type="text" class="form-control form-control-sm sec1td" id="WeightedScore' + rowIndex + '" style="float:right; font-weight:bold; text-align: center; width:100%; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">'
                        },
                        width: "5%"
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
                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "'><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>Department</option><option value ='Ind'>Ind</option></select>");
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
                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="float:right;width:100%; color:black; padding-right:0px; padding-left:0px;" readonly>');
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
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }

                            return select.prop("outerHTML");
                        },
                        width: "350px"
                    },
                    {
                        data: "CompetencyFunctional",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = ""
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
                            }
                            else if (data === undefined) {
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly"></textarea>');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; text-align: center; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; text-align: center; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            }
                            else {
                                data = data.replace(/["]/g, "");
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; text-align: center; color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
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
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
                }
                else if (data === undefined) {
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
                }
                else {
                    data = data.replace(/["]/g, "");
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="PerformanceExpectation' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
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
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
                }
                else if (data === undefined) {
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
                }
                else {
                    data = data.replace(/["]/g, "");
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="CompetencyFunctional' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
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
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
                }
                else if (data === undefined) {
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
                }
                else {
                    data = data.replace(/["]/g, "");
                    var select = $('<textarea class="form-control form-control-sm sec1td" id="DevelopmentalActivity' + rowIndex + '" rows="3" style="width:95%; color:black;"></textarea>');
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
                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; text-align: center; color:black; padding-right:0px; padding-left:0px;">');
                }
                else if (data === undefined) {
                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; text-align: center; color:black; padding-right:0px; padding-left:0px;">');
                }
                else {
                    data = data.replace(/["]/g, "");
                    var select = $('<input type="text" value="" class="form-control form-control-sm sec1td" id="ActivityDeadline' + rowIndex + '" style="width:100%; text-align: center; color:black; padding-right:0px; padding-left:0px;">');
                }

                return select.prop("outerHTML");
            },
            width: "60px"
        },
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
| This function calls the function that initializes section 2(Values) table                 |
| Uses ajax                                                                                 |
| Reference: http://api.jquery.com/jquery.ajax/                                             |
---------------------------------------------------------------------------------------------
*/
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

/*
---------------------------------------------------------------------------------------------
| This functions initializes section 2(Core Values) table                                   |
| This function is called whenever the employee already has a core value                    |
| Uses local storage, html data attribute and ajax                                          |
| Reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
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
                    scrollY: '300px',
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
                            var select = $('<textarea class="form-control form-control-sm sec1td" id="CVCompetencyName' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                        data: 'ActualCriticalIncident',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<textarea class="form-control form-control-sm sec1td" id="CVActualCriticalIncident' + rowIndex + '" rows="5" style="width:95%; color:black;">' + data + '</textarea>');
                            return select.prop("outerHTML");
                        },
                        width: "40%"
                    },
                    {
                        data: 'selfReview',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="CVSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align: center;  color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: 'finalScore',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="CVFinalScore' + rowIndex + '" style="width:100%; font-weight:bold; font-size:15px; text-align: center;  color:black; padding-right:0px; padding-left:0px;" >');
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
| This functions initializes section 2(Core Values) table                                   |
| This function is called whenever the employee doesn't have a core value yet               |
| Uses local storage, html data attribute and ajax                                          |
| Reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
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
                    scrollY: '300px',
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
                            var select = $('<textarea class="form-control form-control-sm sec1td" id="CVCompetencyName' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                            var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="CVSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align: center;  color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: 'CompetencyDesc',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="CVFinalScore' + rowIndex + '" style="width:100%; font-weight:bold; text-align: center;  color:black; padding-right:0px; padding-left:0px;" >');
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
| This functions initializes section 2(Leadership) table                                    |
| This function is called whenever the employee already has a leadership value              |
| Uses local storage, html data attribute and ajax                                          |
| Reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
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
                    scrollY: '300px',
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
                            var select = $('<textarea class="form-control form-control-sm sec1td" id="LCompetencyName' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="LSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align: center;  color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: 'finalScore',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="LFinalScore' + rowIndex + '" style="width:100%; font-weight:bold; font-size:15px; text-align: center; font-size:15px;  color:black; padding-right:0px; padding-left:0px;" >');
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
| This functions initializes section 2(Leadership) table                                    |
| This function is called whenever the employee doesn't have a leadership value yet         |
| Uses local storage, html data attribute and ajax                                          |
| Reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage           |
|            https://jquery.com/                                                            |
|            http://api.jquery.com/jquery.ajax/                                             |
|https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes#HTML_syntax  |
---------------------------------------------------------------------------------------------
*/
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
                    scrollY: '300px',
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
                            var select = $('<textarea class="form-control form-control-sm sec1td" id="LCompetencyName' + rowIndex + '" rows="5" style="width:95%; color:black;" readonly="readonly">' + data + '</textarea>');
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
                            var select = $('<textarea class="form-control form-control-sm sec1td" id="LActualCriticalIncident' + rowIndex + '" rows="5" style="width:95%; color:black;"></textarea>');
                            return select.prop("outerHTML");
                        },
                        width: "40%"
                    },
                    {
                        data: 'CompetencyDesc',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="LSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align: center;  color:black; padding-right:0px; padding-left:0px;" readonly="readonly">');
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: 'CompetencyDesc',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="LFinalScore' + rowIndex + '" style="width:100%; font-size:15px; font-weight:bold; text-align: center;  color:black; padding-right:0px; padding-left:0px;" >');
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
---------------------------------------------------------------------------------------------
| This functions saves goals per row                                                        |
| Uses ajax                                                                                 |
| Reference: http://api.jquery.com/jquery.ajax/                                             |
|            https://jquery.com/                                                            |
--- ------------------------------------------------------------------------------------------
*/ 
function SaveGoals(empId, lineNumber, jobLevel, goalType, goalDesc, goalMeasure, goalResult, compDate, goalWeight, selfRate, mgrRate, i, rowCount) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveGoals",
        async: false,
        data: JSON.stringify({ empID: CLDecrypt(empId), lineNumber: lineNumber, jobLevel: jobLevel, goalType: goalType, goalDesc: goalDesc, goalMeasure: goalMeasure, goalResult: goalResult, compDate: compDate, goalWeight: goalWeight, selfRate: selfRate, mgrRate: mgrRate }),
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
        data: JSON.stringify({ empID: CLDecrypt(empId), lineNumber: lineNumber, jobLevel: jobLevel, goalDesc: PerformanceExpectation, goalMeasure: CompetencyFunctional, goalResult: DevelopmentalActivity, compDate: ActivityDeadline, goalStatus: goalStatus, goalRemarks: goalRemarks }),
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
| This functions saves core value per row                                                   |
| Uses ajax                                                                                 |
| Reference: http://api.jquery.com/jquery.ajax/                                             |
|            https://jquery.com/                                                            |
---------------------------------------------------------------------------------------------
*/ 
function SaveCV(empId, lineNumber, jobLevel, goalType, competencyName, competencyDesc, actualCriticalIncident, selfReview, finalScore) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveCompetencies",
        async: false,
        data: JSON.stringify({ empId: CLDecrypt(empId), lineNumber: lineNumber, jobLevel: jobLevel, goalType: goalType, competencyName: competencyName, competencyDesc: competencyDesc, actualCriticalIncident: actualCriticalIncident, selfReview: selfReview, finalScore: finalScore }),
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
| This functions saves leadership value per row                                             |
| Uses ajax                                                                                 |
| Reference: http://api.jquery.com/jquery.ajax/                                             |
|            https://jquery.com/                                                            |
---------------------------------------------------------------------------------------------
*/ 
function SaveL(empId, lineNumber, jobLevel, goalType, competencyName, competencyDesc, actualCriticalIncident, selfReview, finalScore) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveCompetencies",
        async: false,
        data: JSON.stringify({ empId: CLDecrypt(empId), lineNumber: lineNumber, jobLevel: jobLevel, goalType: goalType, competencyName: competencyName, competencyDesc: competencyDesc, actualCriticalIncident: actualCriticalIncident, selfReview: selfReview, finalScore: finalScore }),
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
| This functions updates header scores value per row                                        |
| Uses ajax                                                                                 |
| Reference: http://api.jquery.com/jquery.ajax/                                             |
|            https://jquery.com/                                                            |
---------------------------------------------------------------------------------------------
*/
function UpdateHeaderScores(empId, sec1Rate, sec1CorpWeight, sec1DeptWeight, sec1IndWeight, sec2Rate, sec3Rate, pmrRate, pmrRateText, PMRCommentsEMP, PMRCommentsMGR) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdateHeaderScores",
        async: false,
        data: JSON.stringify({ empId: CLDecrypt(empId), sec1Rate: sec1Rate, sec1CorpWeight: sec1CorpWeight, sec1DeptWeight: sec1DeptWeight, sec1IndWeight: sec1IndWeight, sec2Rate: sec2Rate, sec3Rate: sec3Rate, pmrRate: pmrRate, pmrRateText: pmrRateText, PMRCommentsEMP: PMRCommentsEMP, PMRCommentsMGR: PMRCommentsMGR }),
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
| This functions delimits ratings to 0 to 5              |
----------------------------------------------------------
*/
function InitRateDelimiter(elementId, rowIndex) {
    $(elementId + rowIndex).on('blur', function () {
        if ($(elementId + rowIndex).val() > 5 || $(elementId + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $(elementId + rowIndex).val(0);
        }
    });
}
/*
-------------------------------------------------------------------------------
| These functions                                                             |
| WSGoalWeightValidation                                                      |
| WSSelfRateValidation                                                        |
| WSGoalTypeValidation                                                        |
| Are intended functions intended for validation of goal weight and rate.     |
-------------------------------------------------------------------------------
*/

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
    var corpGuide = 0
    //var corpGuide = parseInt($('#tdCorpGuide').text());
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

            //if ($('#goalType' + i).val() == 'Corp') {
            //    existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
            //    //progressValue = parseFloat((((weightValue + existingWeightCorp) / corpGuide)) * 100);
            //    tweight = weightValue + existingWeightCorp;
            //    rweight = parseFloat(tweight).toFixed(2);

            //    progressValue = parseFloat((((tweight) / corpGuide)) * 100);
            //   // if ((existingWeightCorp + weightValue) > corpGuide) {
            //    if ((rweight) > corpGuide) {
            //    $("#prgCorp").attr({
            //            "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
            //        //"aria-valuenow": weightValue + existingWeightCorp
            //            "aria-valuenow": rweight
            //        });
            //        $('#prgCorp').css('width', progressValue + '%');
            //        //$("#prgCorp").text(weightValue + existingWeightCorp);
            //        $("#prgCorp").text(rweight);
            //    }
            //    //else if ((existingWeightCorp + weightValue) == corpGuide) {
            //    else if ((rweight) == corpGuide) {
            //        $("#prgCorp").attr({
            //            "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
            //            //"aria-valuenow": weightValue + existingWeightCorp
            //            "aria-valuenow": rweight
            //        });
            //        $('#prgCorp').css('width', progressValue + '%');
            //        // $("#prgCorp").text(weightValue + existingWeightCorp);
            //        $("#prgCorp").text(rweight);
            //    }
            //    else {
            //        $("#prgCorp").attr({
            //            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
            //            // "aria-valuenow": weightValue + existingWeightCorp
            //            "aria-valuenow": rweight
            //        });
            //        $('#prgCorp').css('width', progressValue + '%');
            //        //   $("#prgCorp").text(weightValue + existingWeightCorp);
            //        $("#prgCorp").text(rweight);
            //    }
            //    $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            //    $('#WeightedScore' + i).val($weightedScore.toFixed(2));
            //}
            if ($('#goalType' + i).val() == 'DivDept') {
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

/*
----------------------------------------------------------
| This function initializes goal weight input textbox    |
| that on blur(when user removes focus on textbox) it    |
| validates the goal distribution & score                |
----------------------------------------------------------
*/
function WSGoalWeightValidation(rowIndex, totalRow) {
        $("#GoalWeight" + rowIndex).on('blur', function () {
            if ($('#MgrRate' + rowIndex).val() > 5 || $('#MgrRate' + rowIndex).val() < 0) {
                alert('Ratings accepted are only from 0 to 5');
                $('#MgrRate' + rowIndex).val(0)
            }
            else {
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
----------------------------------------------------------
| This function initializes rate input textbox           |
| that on blur(when user removes focus on textbox) it    |
| validates the goal distribution & calculates score     |
----------------------------------------------------------
*/
function WSSelfRateValidation(rowIndex, totalRow) {
    $("#MgrRate" + rowIndex).on('blur', function () {
        if ($('#MgrRate' + rowIndex).val() > 5 || $('#MgrRate' + rowIndex).val() < 0) {
            alert('Ratings accepted are only from 0 to 5');
            $('#MgrRate' + rowIndex).val(0)
        }
        else {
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
----------------------------------------------------------
| This function initializes goal type combo box          |
| that on blur(when user removes focus on textbox) it    |
| validates the goal distribution & calculates score     |
----------------------------------------------------------
*/
function WSGoalTypeValidation(rowIndex, totalRow) {
    $('#goalType' + rowIndex).on('focus', function(){
        previousValue = $(this).val();
    }).on('change', function(){
        $(this).val(previousValue);
    });
}

/*
----------------------------------------------------------
| This function initializes self rate input textbox      |
| that on blur(when user removes focus on textbox) it    |
| validates the  score for values                        |
| This function depracated you may use                   |
| the other InitCVSelfRateValidation                     |
| just commenting this for future your reference         |
----------------------------------------------------------
*/
// function InitCVSelfRateValidation(totalRow) {
//     /*Core values */
//     $CVscore = 0;
//     $CVWeight = 0;
//     $CVWeightedScore = 0;
//     $averageDividend = 0;

//     for (i = 1; i <= totalRow; i++) {
//         if (parseFloat($('#CVFinalScore' + i).val()) != 0) {
//             $CVscore = $CVscore + parseFloat($('#CVFinalScore' + i).val());
//             $averageDividend += 1;
//         }
//     }

//     $CVWeight = parseFloat($('#tdCVWeight').text());

//     if ($averageDividend != 0) {
//         $CVscore = $CVscore / $averageDividend;
//         $('#tdCVScore').text($CVscore.toFixed(2));
//         $('#txtaverageCVfinalrate').text($CVscore.toFixed(2));
//     }
//     else {
//         $('#tdCVScore').text(0);
//     }

//     $CVWeightedScore = parseFloat(($CVWeight / 100) * $CVscore);

//     $("#tdCVWeightedScore").text($CVWeightedScore.toFixed(2));

//     $section1 = parseFloat($('#tdGoalWeightedScore').text());
//     $section2 = parseFloat($('#tdCVWeightedScore').text());
//     $section3 = parseFloat($('#tdLWeightedScore').text());
//     $overallScore = $section1 + $section2 + $section3;
//     $('#overallScore').val($overallScore.toFixed(2));

//     if ($overallScore == 5) {
//         $('#overallQualitativeRating').val('OUTSTANDING');
//     }
//     else if ($overallScore >= 4) {
//         $('#overallQualitativeRating').val('EXCELLENT');
//     }
//     else if ($overallScore >= 3) {
//         $('#overallQualitativeRating').val('GOOD');
//     }
//     else if ($overallScore >= 2) {
//         $('#overallQualitativeRating').val('SATISFACTORY');
//     }
//     else {
//         $('#overallQualitativeRating').val('UNSATISFACTORY');
//     }
// }

/*
----------------------------------------------------------
| This function initializes self rate validation         |
| by running the function without the need of blur event |
| validates the  score for values                        |
----------------------------------------------------------
*/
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

/*
----------------------------------------------------------
| This function initializes self rate input textbox      |
| that on blur(when user removes focus on textbox) it    |
| validates the  score for values                        |
----------------------------------------------------------
*/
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

/*
----------------------------------------------------------
| This function initializes self rate validation         |
| by running the function without the need of blur event |
| validates the  score for leadership                    |
----------------------------------------------------------
*/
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
    }}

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

    function InitCVFinalRateValidation(totalRow){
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

    function CVFinalRateValidation(rowIndex, totalRow){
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

 function InitLFinalRateValidation(totalRow){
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

/*
----------------------------------------------------------
| This function initializes self rate input textbox      |
| that on blur(when user removes focus on textbox) it    |
| validates the  score for leadership                    |
----------------------------------------------------------
*/
function LFinalRateValidation(rowIndex, totalRow){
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
            $('#emailModal').modal('hide');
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
    }).done(function () {
        $isSuccess = 1;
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
    $corpGuide = 0
    $divdeptGuide = parseFloat($('#tdDivDeptGuide').text());
    $indGuide = parseFloat($('#tdIndGuide').text());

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
    var rowCountL = infoL.recordsTotal;

    var errorGoals = 0;
    var errorIDP = 0;
    var errorCV = 0;
    var errorL = 0;
    var headerError = 0;
    $empId = getParameterByName('empId');
    $jobLevel = $('#txtJobLevel').val();

    if ($prgDivDept == $divdeptGuide && $prgInd == $indGuide) {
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
        //        $CVactualCriticalIncident = $('#CVActualCriticalIncident' + i).val();
        //        $CVSelfReview = $('#CVSelfReview' + i).val();
        //        $CVFinalScore = $('#CVFinalScore' + i).val();

        //        errorCV = SaveCV($empId, $lineNumber, $jobLevel, 'CV', $competencyName, $competencyDesc, $CVactualCriticalIncident, $CVSelfReview, $CVFinalScore);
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

        if (errorIDP == 0) {
            var jsonstr = '';
            var JsonGoals = {};
            var strtbl = '';
            tableIDP.rows().every(function (rowIdx, tableLoop, rowLoop) {
                JsonGoals["EmpID"] = CLDecrypt($empId);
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
                JsonGoals["EmpID"] = CLDecrypt($empId);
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
                JsonGoals["EmpID"] = CLDecrypt($empId);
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
        //$sec1CorpWeight = parseFloat($('#tdCorpGuide').text());
        $sec1CorpWeight = 0;
        $sec1DeptWeight = parseFloat($('#tdDivDeptGuide').text());
        $sec1IndWeight = parseFloat($('#tdIndGuide').text());
        $sec2Rate = parseFloat($('#tdCVWeightedScore').text());
        $sec3Rate = parseFloat($('#tdLWeightedScore').text());
        $pmrRate = $('#overallScore').val();
        $pmrRateText = $('#overallQualitativeRating').val();
        $PMRCommentsEMP = $('#txtEmployeeComments').val();
        $PMRCommentsMGR = $('#txtManagerComments').val();

        headerError = UpdateHeaderScores($empId, $sec1Rate, $sec1CorpWeight, $sec1DeptWeight, $sec1IndWeight, $sec2Rate, $sec3Rate, $pmrRate, $pmrRateText, $PMRCommentsEMP, $PMRCommentsMGR);

        if (errorGoals == 0 && errorIDP == 0 && errorCV == 0 && errorL == 0 && headerError == 0) {
            UpdatePMSStatus(empId, pmsStatus)
        }
        else {
            swal({
                type: "error",
                text: "Goals, Competencies and IDP are not saved properly. Please try again."
            });
        }
    }
    else {
        swal({
            type: "error",
            text: "Please check goal weight distribution."
        });
    }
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
| This function gets the comments for the user's pmr     |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function GetComments(empId, evalYear){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetComments",
        data: JSON.stringify({ empId: CLDecrypt(empId), evalYear: evalYear}),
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
        async: false,
        success: function (data) {
            var myData = JSON.parse(data.d);
            var appUser = CLDecrypt(getParameterByName('appUser'));
            var success;
            success =  myData["success"];

           // success = true;
            if (success == true) {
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

                else if ($pmsStatus == 'Sent2HR') {
                    var accesstype = '';

                    $.ajax({
                        type: "POST",
                        async: false,
                        url: "/Service/Portal.asmx/CheckAccount",
                        data: JSON.stringify({ adAccount: ad }),
                        contentType: "application/json; charset=utf-8",
                        dataType: "json",
                        success: function (data) {
                            var myData = JSON.parse(data.d);

                            if (myData.err == '0') {

                                accesstype = myData.data[0]["UserType"];
                            }

                        },
                        error: function (request, status, error) {
                            alert(request.responseText);
                        }
                    });

                    if (accesstype == 'HR' || accesstype == 'HR2') {
                        $ApproverLoginName = appUser;
                        $('#approverLogin').modal('hide');
                        swal({
                            type: "success",
                            text: "Logged in successfully"
                        });
                        AddTrail('Logged in as PMR Admin', '', $ApproverLoginName);
                    }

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
    $('#section1Instruction').html($section1paragraph);
    $('#section2Instruction').html($section2paragraph);
    $('#section3Instruction').html($section3paragraph);
    $('#section4Instruction').html($section4paragraph);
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
        data: JSON.stringify({ appYear: 'CY' }),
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