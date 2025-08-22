$(document).ready(function () {
    if(localStorage.getItem("pms_empId") === null){
        window.location.href = "/Forms/accessdenied.aspx";
    }
    else{
        var isGranted = CheckAccess(CLDecrypt(localStorage.getItem("pms_SID")));
        if(isGranted >= 1){
            InitRetrievePMR();
            $(document).ajaxStart(function () {
                $("#loadingDiv").show();
            });

            $(document).ajaxStop(function () {
                setTimeout(function () {
                    $("#loadingDiv").hide();
                }, 1500)
            });
        }
        else
        {
            window.location.href = "/Forms/accessdenied.aspx";
        }
    }
});

function InitRetrievePMR() {
    html2pdf();
    var eh = 1;
    var s1 = 1;
    var s2 = 1;
    var s3 = 1;
    var s4 = 1;

    $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
    $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
    $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
    $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
    $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");

    $('#btnEmployeeHeader').on('click', function(){
        if(eh == 0){
            $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
            eh = 1;
            $('#pmrHeader').show();
        }
        else{
            $("#btnEmployeeHeader").removeClass().addClass("btn btn-color btn-sm btn-primary");
            eh = 0;
            $('#pmrHeader').hide();
        }
    });

    $('#btnSection1').on('click', function(){
        if(s1 == 0){
            $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
            s1 = 1;
            $('#divGoals').show();
        }
        else{
            $("#btnSection1").removeClass().addClass("btn btn-color btn-sm btn-primary");
            s1 = 0;
            $('#divGoals').hide();
        }
    });

    $('#btnSection2').on('click', function(){
        if(s2 == 0){
            $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
            s2 = 1;
            $('#divCompetencies').show();
        }
        else{
            $("#btnSection2").removeClass().addClass("btn btn-color btn-sm btn-primary");
            s2 = 0;
            $('#divCompetencies').hide();
        }
    });

    $('#btnSection3').on('click', function(){
        if(s3 == 0){
            $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
            s3 = 1;
            $('#divPerformanceSummary').show();
        }
        else{
            $("#btnSection3").removeClass().addClass("btn btn-color btn-sm btn-primary");
            s3 = 0;
            $('#divPerformanceSummary').hide();
        }
    });

    $('#btnSection4').on('click', function(){
        if(s4 == 0){
            $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
            s4 = 1;
            $('#divIdp').show();
        }
        else{
            $("#btnSection4").removeClass().addClass("btn btn-color btn-sm btn-primary");
            s4 = 0;
            $('#divIdp').hide();
        }
    });

    InitInstructions();
    $('#divGoalWeight').hide();
    $('#divSeparator').show();

    $('#btnRetrieve').on('click', function(){

        $empId = $('#txtEmployeeId').val();
        if($empId == ''){

        }
        else{
            InitTblSection1($empId);
            InitIDP($empId);
            InitTblSection2($empId);
            InitHeader($empId);
            GetReviewInfo();

        }
    });
}
function InitTblSection1(empId) {
    $('#tblSection1').DataTable().destroy();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetGoals",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                var dataLength = myData.data.length;

                $('#tblSection1').DataTable({
                    scrollY: false,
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
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' ><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select>");
                            }
                            else if (data == 'Corp') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' ><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'>Ind</option></select>");
                            }
                            else if (data == 'DivDept') {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' ><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept' selected>DivDept</option><option value ='Ind'>Ind</option></select>");
                            }
                            else {
                                var select = $("<select class='custom-select form-control-sm sec1td' id='goalType" + rowIndex + "' ><option value='None'></option><option value ='Corp' selected>Corp</option><option value ='DivDept'>DivDept</option><option value ='Ind'selected>Ind</option></select>");
                            }
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "GoalDesc"
                    },
                    {
                        data: "GoalMeasure"
                    },
                    {
                        data: "GoalResult"
                    },
                    {
                        data: "CompDate"
                    },
                    {
                        data: "GoalWeight",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = "0";
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;"/>');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;"/>');
                            }
                            else {
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber " id="GoalWeight' + rowIndex + '" style=" font-weight: bold; text-align: center; width: 100%; color: black; padding-right: 0px; padding-left: 0px;"/>');
                            }

                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: "SelfRate",
                        render: function (data, type, full, meta) {
                            var rowIndex = (meta.row) + 1;
                            if (data === null) {
                                data = 0;
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="text-align:center; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;"/>');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="text-align:center; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;"/>');
                            }
                            else {
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="SelfRate' + rowIndex + '" style="text-align:center; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;"/>');
                            }
                            return select.prop("outerHTML");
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
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="font-size:15px; text-align:center; font-weight: bold; font-size:15px; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;"/>');
                            }
                            else if (data === undefined) {
                                var select = $('<input type="text" value="0" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="font-size:15px; text-align:center; font-weight: bold; font-size:15px; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;"/>');
                            }
                            else {
                                var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="MgrRate' + rowIndex + '" style="font-size:15px; text-align:center; font-weight: bold; font-size:15px; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;"/>');
                            }
                            return select.prop("outerHTML");
                        }
                    },

                    {
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;

                            return '<input type="text" class="form-control form-control-sm sec1td" id="WeightedScore' + rowIndex + '" style="text-align:center; font-weight: bold; float:right;width:100%; color:black; padding-right:0px; padding-left:0px;" />'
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
    var table =  $('#tblSection1').DataTable();
    var rowCount = table.data().count();

    InitWSGoalWeightValidation(1, rowCount);

});
}

function InitIDP(empId) {
    $('#tblSection4').DataTable().destroy();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetIDP",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                var dataLength = myData.data.length;
                $('#tblSection4').DataTable({
                    scrollY: false,
                    scrollCollapse: true,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        data: "PerformanceExpectation"
                    },
                    {
                        data: "CompetencyFunctional"
                    },
                    {
                        data: "DevelopmentalActivity"
                    },
                    {
                        data: "ActivityDeadline"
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

function InitTblSection2(empId) {
    
    InitEmpCoreValues(empId);
    InitEmpLeadership(empId);
            
}

function InitEmpCoreValues(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmpCoreValues",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                for (i = 0; i < myData.data.length; i++) {
                    var elem = $('<input type="hidden" id="CVLineNumber' + (i + 1) + '" value="' + myData.data[i]["LineNumber"] + '"></input>');
                    $('#idsdiv').append(elem);
                }

                $('#tblSection2').DataTable().destroy();

                $('#tblSection2').DataTable({
                    scrollY: false,
                    scrollCollapse: false,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'CompetencyName'
                    },
                    {
                        data: 'CompetencyDesc'
                    },
                    {
                        data: 'ActualCriticalIncident'
                    },
                    {
                        data: 'selfReview',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="CVSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align:center;  color:black; padding-right:0px; padding-left:0px;"/>');
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: 'finalScore',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="CVFinalScore' + rowIndex + '" style="width:100%; font-size:15px; font-weight:bold; text-align:center;  color:black; padding-right:0px; padding-left:0px;" />');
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

        InitCVSelfRateValidation(rowCount);
        InitCVFinalRateValidation(rowCount);

    });
}


function InitEmpLeadership(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmpLeadership",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                for (i = 0; i < myData.data.length; i++) {
                    var elem = $('<input type="hidden" id="LLineNumber' + (i + 1) + '" value="' + myData.data[i]["LineNumber"] + '"></input>');
                    $('#idsdiv').append(elem);

                }
                $('#tblSection22').DataTable().destroy();
                $('#tblSection22').DataTable({
                    scrollY: false,
                    scrollCollapse: false,
                    paging: false,
                    searching: false,
                    sort: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'CompetencyName'
                    },
                    {
                        data: 'CompetencyDesc'
                    },
                    {
                        data: 'ActualCriticalIncident'
                    },
                    {
                        data: 'selfReview',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="LSelfReview' + rowIndex + '" style="width:100%; font-weight:bold; text-align:center; color:black; padding-right:0px; padding-left:0px;"/>');
                            return select.prop("outerHTML");
                        }
                    },
                    {
                        data: 'finalScore',
                        render: function (data, type, row, meta) {
                            var rowIndex = (meta.row) + 1;
                            var select = $('<input type="text" value="' + data + '" class="form-control form-control-sm sec1td onlynumber" id="LFinalScore' + rowIndex + '" style="width:100%; font-weight:bold; font-size:15px; text-align:center; color:black; padding-right:0px; padding-left:0px;" />');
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

        InitLSelfRateValidation(rowCount);
        InitLFinalRateValidation(rowCount);
        
    });
}

function InitHeader(empId) {

    var username = GetUsername(empId);

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/CheckAccount",
        data: JSON.stringify({ adAccount: username}),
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


                $pmsStatus = myData.data[0]["Status"].toUpperCase();

                if ($pmsStatus == 'UPDATED') {

                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#sendToRatee').hide();
                    $('#headerCurrentApprover').hide();
                }
                else if ($pmsStatus == 'SAVED') {

                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#sendToRatee').hide();
                    $('#headerCurrentApprover').hide();
                }
                else if ($pmsStatus == 'SENT2RATEE') {

                    $('#sendToLine2').hide();
                    $('#sendToHr').hide();
                    $('#sendToRatee').hide();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#headerCurrentApprover').hide();
                }
                else if ($pmsStatus == 'SENT2APP1' && myData.data[0]["IDLineManager2"] == '') {

                    $('#sendToRatee').show();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').show();

                    $('#currentApproverName').val(myData.data[0]["LineManager"]);
                    $('#currentApproverEmail').val(myData.data[0]["LineManagerEmail"]);
                }
                else if ($pmsStatus == 'SENT2APP1' && myData.data[0]["IDLineManager2"] != '') {

                    $('#sendToRatee').show();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').show();
                    $('#sendToHr').hide();

                    $('#currentApproverName').val(myData.data[0]["LineManager"]);
                    $('#currentApproverEmail').val(myData.data[0]["LineManagerEmail"]);
                }
                else if ($pmsStatus == 'SENT2APP2') {

                    $('#sendToRatee').show();
                    $('#saveGoals').hide();
                    $('#sendToLine1').hide();
                    $('#sendToLine2').hide();
                    $('#sendToHr').show();

                    $('#currentApproverName').val(myData.data[0]["LineManager2"]);
                    $('#currentApproverEmail').val(myData.data[0]["LineManager2Email"]);
                }
                else if ($pmsStatus == 'SENT2HR') {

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
        GetApprovalDates(empId);
        GetComments(empId, localStorage.getItem('pms_evalYear'));
        InitInstructions();
    });
}

function GetUsername(empId){
    var adAccount;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        async: false,
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {

                adAccount = myData.data[0]["ADAccount"];
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });

    return adAccount;
}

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

function GetComments(empId, evalYear){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetComments",
        data: JSON.stringify({ empId: empId, evalYear: evalYear}),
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

function InitWSGoalWeightValidation(rowIndex, totalRow) {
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

        //if ($('#goalType' + i).val() == 'Corp') {
        //    existingWeightCorp = parseFloat($('#prgCorp').attr('aria-valuenow'));
        //    progressValue = parseFloat((((weightValue + existingWeightCorp) / corpGuide)) * 100);

        //    if ((existingWeightCorp + weightValue) > corpGuide) {
        //        $("#prgCorp").attr({
        //            "class": "progress-bar progress-bar-striped progress-bar-animated bg-danger",
        //            "aria-valuenow": weightValue + existingWeightCorp
        //        });
        //        $('#prgCorp').css('width', progressValue + '%');
        //        $("#prgCorp").text(weightValue + existingWeightCorp);
        //    }
        //    else if ((existingWeightCorp + weightValue) == corpGuide) {
        //        $("#prgCorp").attr({
        //            "class": "progress-bar progress-bar-striped progress-bar-animated bg-success",
        //            "aria-valuenow": weightValue + existingWeightCorp
        //        });
        //        $('#prgCorp').css('width', progressValue + '%');
        //        $("#prgCorp").text(weightValue + existingWeightCorp);
        //    }
        //    else {
        //        $("#prgCorp").attr({
        //            "class": "progress-bar progress-bar-striped progress-bar-animated bg-primary",
        //            "aria-valuenow": weightValue + existingWeightCorp
        //        });
        //        $('#prgCorp').css('width', progressValue + '%');
        //        $("#prgCorp").text(weightValue + existingWeightCorp);
        //    }
        //}
        if ($('#goalType' + i).val() == 'DivDept') {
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
            $weightedScore = ($('#GoalWeight' + i).val() / 100) * $('#MgrRate' + i).val();
            $('#WeightedScore' + i).val($weightedScore.toFixed(2));
            totalWeightedScore = totalWeightedScore + $weightedScore;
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
        $('#overallQualitativeRating').val('EXCELLENT');
    }
    else if ($overallScore >= 3) {
        $('#overallQualitativeRating').val('GOOD');
    }
    else if ($overallScore >= 2) {
        $('#overallQualitativeRating').val('SATISFACTORY');
    }
    else {
        $('#overallQualitativeRating').val('UNSATISFACTORY');
    }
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
        $('#overallQualitativeRating').val('EXCELLENT');
    }
    else if ($overallScore >= 3) {
        $('#overallQualitativeRating').val('GOOD');
    }
    else if ($overallScore >= 2) {
        $('#overallQualitativeRating').val('SATISFACTORY');
    }
    else {
        $('#overallQualitativeRating').val('UNSATISFACTORY');
    }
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
        $('#overallQualitativeRating').val('EXCELLENT');
    }
    else if ($overallScore >= 3) {
        $('#overallQualitativeRating').val('GOOD');
    }
    else if ($overallScore >= 2) {
        $('#overallQualitativeRating').val('SATISFACTORY');
    }
    else {
        $('#overallQualitativeRating').val('UNSATISFACTORY');
    }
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

function appendNewOne() {
    html2canvas($("#capture"), {
        onrendered: function(canvas) {
            document.body.appendChild(canvas);
        }
    });
}


function html2pdf(){
    var doc = new jsPDF();
    var style = "<style>.nav-link,.sec1td,body{color:#000}.sec1td,.test>input,input>textarea,tbody>tr>td,tbody>tr>td>input[type=text],thead>tr>th{font-size:11px}.addRow,.btn-circle,.test>p,thead>tr>th{text-align:center}#menubutton:hover,#optionsbutton:hover,.addRow:hover{cursor:pointer} .hidden{display:none}body{font-family:Tahoma;margin:0;padding:0;background-color:#fff}.sec1td{vertical-align:middle}.card{border-color:#428bca;box-shadow:0 10px 20px 0 rgba(0,0,0,.2),0 10px 20px 0 rgba(0,0,0,.19)}.card-header{background-color:#428bca;box-shadow:0 10px 15px 0 rgba(0,0,0,.2),0 10px 15px 0 rgba(0,0,0,.19);margin-bottom:10px;color:#000}.nav-link:hover{color:#fff}input>text:focus{color:#000}.test{float:right;margin-top:5cm;right:0;position:fixed!important;z-index:100}.test>input{width:70px}.test>input:hover{box-shadow:0 14px 15px rgba(0,0,0,.25),0 5px 5px rgba(0,0,0,.22);transition:all .3s;transform:translateZ(10px)}.test>p{font-size:10px}.pmsheader input[type=text]{font-size:11px;max-height:90%;max-width:100%;border:none;background-color:transparent;color:#000;margin:0;padding:0}.pmsheader label{font-size:11px;max-height:90%;margin:0;padding:0}.nav>li>a{padding-top:3px;padding-bottom:3px}.card-header{max-height:40px}.btn-circle{width:30px;height:30px;padding:6px 0;font-size:12px;line-height:1.428571429;border-radius:15px;margin-bottom:10px}.btn-circle:hover{-moz-transform:rotate(360deg);-webkit-transform:rotate(360deg);-o-transform:rotate(360deg);transform:rotate(360deg)}.btn-circle.btn-lg{width:40px;height:40px;padding:8px 13px;font-size:12px;line-height:1.33;border-radius:25px}.btn-circle.btn-xl{width:70px;height:70px;padding:10px 16px;font-size:24px;line-height:1.33;border-radius:35px}.clickable:hover{cursor:pointer;width:90%;height:90%}label{font-size:12px}.bordered{border:2px solid #333;border-radius:10px;box-shadow:0 10px 10px 0 rgba(0,0,0,.2),0 10px 10px 0 rgba(0,0,0,.19)}.colored{background-color:#a9a9a9;border-radius:10px}.colored2{background-color:#428bca}.btn-color:hover,.selectedmenu{background-color:#0c6121}table.table-bordered>thead>tr>th{border:1px #333}textarea{white-space:normal;font-size:11px}p{margin:0;padding:0}#txtEmployeeComments,#txtManagerComments{background:#f8d7d7}#txtEmployeeComments:focus,#txtManagerComments:focus{background:#a7a7a7}.no-gutter>[class*=col-]{padding-left:0!important;padding-right:0!important}input[type=button]:disabled:hover{cursor:not-allowed}.colpadding-0{padding-right:0;padding-left:0}.rotate{-moz-transition:all .3s linear;-webkit-transition:all .3s linear;transition:all .3s linear}.rotate.down{-moz-transform:rotate(180deg);-webkit-transform:rotate(180deg);transform:rotate(180deg)}.custom-select{max-width:80%;height:10px;line-height:10px}</style>"
    var divContents = style + document.getElementById("capture").innerHTML;

    var specialElementHandlers = {
        '#editor': function(element, renderer){
            return true;
        }
    };

    $('#btnExport').click(function () {
        doc.fromHTML(divContents, 15, 15, {
            'width': 300, 
            'elementHandlers': specialElementHandlers
        });
        
        doc.save('export-file.pdf');
    });
}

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

function GetSignatureNames(){
    var fullName = $('#txtLastName').val() + ', ' + $('#txtFirstName').val();
    $('#txtEmployeeNameSentDate').text('Employee: ' + fullName);
    $('#txtApproverNameApproveDate').text('Line Manager: ' + $('#txtNameLineManager1').val());
    $('#txtApprover2NameApproveDate').text('2nd Level/Line Manager: ' + $('#txtNameLineManager2').val());
}

function PrintDiv() {



    var d = new Date();
    var n = d.toLocaleString([], { hour12: true });

    var scripts = '<script src="/../Plugins/jQuery%203.2.1/jquery-3.2.1.js"></script><script src="/../Plugins/DataTables/datatables.min.js"></script><script src="/../Scripts/RetrievePMR.js"></script> ';
    var stylesheets = '<link href="/../Plugins/Bootstrap%204.0.0/css/bootstrap.min.css" rel="stylesheet" /> <link href="/../Plugins/DataTables/DataTables-1.10.16/css/dataTables.bootstrap4.min.css" rel="stylesheet" />';
    var style = '<style>.nav-link,.sec1td,body{color:#000}.sec1td,.test>input,input>textarea,tbody>tr>td,tbody>tr>td>input[type=text],thead>tr>th{font-size:11px}.addRow,.btn-circle,.test>p,thead>tr>th{text-align:center}#menubutton:hover,#optionsbutton:hover,.addRow:hover{cursor:pointer}.hidden{display:none}body{font-family:Tahoma;margin:0;padding:0;background-color:#fff}.sec1td{vertical-align:middle}.card{border-color:#428bca;box-shadow:0 10px 20px 0 rgba(0,0,0,.2),0 10px 20px 0 rgba(0,0,0,.19)}.card-header{background-color:#428bca;box-shadow:0 10px 15px 0 rgba(0,0,0,.2),0 10px 15px 0 rgba(0,0,0,.19);margin-bottom:10px;color:#000}.nav-link:hover{color:#fff}input>text:focus{color:#000}.test{float:right;margin-top:5cm;right:0;position:fixed!important;z-index:100}.test>input{width:70px}.test>input:hover{box-shadow:0 14px 15px rgba(0,0,0,.25),0 5px 5px rgba(0,0,0,.22);transition:all .3s;transform:translateZ(10px)}.test>p{font-size:10px}.pmsheader input[type=text]{font-size:11px;max-height:90%;max-width:100%;border:none;background-color:transparent;color:#000;margin:0;padding:0}.pmsheader label{font-size:11px;max-height:90%;margin:0;padding:0}.nav>li>a{padding-top:3px;padding-bottom:3px}.card-header{max-height:40px}.btn-circle{width:30px;height:30px;padding:6px 0;font-size:12px;line-height:1.428571429;border-radius:15px;margin-bottom:10px}.btn-circle:hover{-moz-transform:rotate(360deg);-webkit-transform:rotate(360deg);-o-transform:rotate(360deg);transform:rotate(360deg)}.btn-circle.btn-lg{width:40px;height:40px;padding:8px 13px;font-size:12px;line-height:1.33;border-radius:25px}.btn-circle.btn-xl{width:70px;height:70px;padding:10px 16px;font-size:24px;line-height:1.33;border-radius:35px}.clickable:hover{cursor:pointer;width:90%;height:90%}label{font-size:12px}.bordered{border:2px solid #333;border-radius:10px;box-shadow:0 10px 10px 0 rgba(0,0,0,.2),0 10px 10px 0 rgba(0,0,0,.19)}.colored{background-color:#a9a9a9;border-radius:10px}.colored2{background-color:#428bca}.btn-color:hover,.selectedmenu{background-color:#0c6121}table.table-bordered>thead>tr>th{border:1px #333}textarea{white-space:normal;font-size:11px}p{margin:0;padding:0}#txtEmployeeComments,#txtManagerComments{background:#f8d7d7}#txtEmployeeComments:focus,#txtManagerComments:focus{background:#a7a7a7}.no-gutter>[class*=col-]{padding-left:0!important;padding-right:0!important}input[type=button]:disabled:hover{cursor:not-allowed}.colpadding-0{padding-right:0;padding-left:0}.rotate{-moz-transition:all .3s linear;-webkit-transition:all .3s linear;transition:all .3s linear}.rotate.down{-moz-transform:rotate(180deg);-webkit-transform:rotate(180deg);transform:rotate(180deg)}.custom-select{max-width:80%;height:10px;line-height:10px}</style>';
    var divContents = '<html><head><title>PMR PRINT/EXPORT</title></head><body> '+ scripts + stylesheets + style + document.getElementById("capture").innerHTML + '</body></html>';
   
   /* var divContents = '<html><head><title>e-PMR</title></head><body>'+ style + $("#capture").get(0) + '</body></html>';
    $.ajax({
        type: "POST",
        async: true,
        url: "/../Service/Portal.asmx/html2pdf",
        data: JSON.stringify({ divContents: divContents }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if(myData == '1'){
             swal({
                type: "success",
                text: "Export successful"
             });   
            }

        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });*/

    var printWindow = window.open('', '');
    printWindow.document.write('<html><head><title>e-PMR</title>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(divContents);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.window;

}
