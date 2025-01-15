$(document).ready(function () {
    if(localStorage.getItem("pms_empId") === null){
        window.location.href = "/Forms/accessdenied.aspx";
    }else{
        var isGranted = CheckAccess(CLDecrypt(localStorage.getItem("pms_SID")));
        if(isGranted >= 1){
            InitReports();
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

function InitReports() {


    if(CLDecrypt(localStorage.getItem("pms_userType")) == "HR2"){
        $('#btnReport1').remove();
        $('#divReport1').remove();
    }

    const d = new Date();
    let year = d.getFullYear();
    for(var i = year; i>=2016; i--){
        $('#evalYearReport1').append('<option value="' + i + '">' + i + '</option> ');
        $('#evalYearReport2').append('<option value="' + i + '">' + i + '</option> ');
        $('#evalYearReport3').append('<option value="' + i + '">' + i + '</option> ');
        $('#evalYearReport4').append('<option value="' + i + '">' + i + '</option> ');
        $('#hlclstor').append('<option value="' + i + '">' + i + '</option> ');
    }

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

    $("#btnReport1").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
    $("#btnReport2").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnReport3").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnReport4").removeClass().addClass("btn btn-color btn-sm btn-primary");
    $("#btnReport5").removeClass().addClass("btn btn-color btn-sm btn-primary");

    $('#divReport1').show();
    $('#divReport2').hide();
    $('#divReport3').hide();
    $('#divReport4').hide();
    $('#divReport5').hide();

    $('#btnReport1').on('click', function(){

        $("#btnReport1").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnReport2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $('#divReport1').show();
        $('#divReport2').hide();
        $('#divReport3').hide();
        $('#divReport4').hide();
        $('#divReport5').hide();
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });
    $('#btnReport2').on('click', function(){

        $("#btnReport2").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnReport1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $('#divReport1').hide();
        $('#divReport2').show();
        $('#divReport3').hide();
        $('#divReport4').hide();
        $('#divReport5').hide();
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });
    $('#btnReport3').on('click', function(){

        $("#btnReport3").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnReport2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport4").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $('#divReport1').hide();
        $('#divReport2').hide();
        $('#divReport3').show();
        $('#divReport4').hide();
        $('#divReport5').hide();
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });
    $('#btnReport4').on('click', function(){

        $("#btnReport4").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnReport2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport5").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $('#divReport1').hide();
        $('#divReport2').hide();
        $('#divReport3').hide();
        $('#divReport4').show();
        $('#divReport5').hide();
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });


    $('#btnReport5').on('click', function () {

        $("#btnReport5").removeClass().addClass("btn btn-color btn-sm btn-primary selectedmenu");
        $("#btnReport2").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport3").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport1").removeClass().addClass("btn btn-color btn-sm btn-primary");
        $("#btnReport4").removeClass().addClass("btn btn-color btn-sm btn-primary");

        $('#divReport1').hide();
        $('#divReport2').hide();
        $('#divReport3').hide();
        $('#divReport4').hide();
        $('#divReport5').show();


    });

    $("#btnExport").click(function () {
        $("[id*=btnGenerate]").click();
    });

    GenerateEmployeeReport(CLDecrypt(localStorage.getItem("pms_evalYear")));
    GenerateGoalDetailsReport(CLDecrypt(localStorage.getItem("pms_evalYear")));
    GenerateMidYearReport(CLDecrypt(localStorage.getItem("pms_evalYear")));
    GeneratePMRCompletionRateReport(CLDecrypt(localStorage.getItem("pms_evalYear")));

    $('#generateReport1').on('click', function(){
        $evalYear = $('#evalYearReport1').val();

        GenerateEmployeeReport($evalYear);
        AddTrail('Generated Employee Report', localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
    });

    $('#generateReport2').on('click', function(){
        $evalYear = $('#evalYearReport2').val();

        GenerateGoalDetailsReport($evalYear);
        AddTrail('Generated Goal Details Report', localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
    });
    $('#generateReport3').on('click', function(){
        $evalYear = $('#evalYearReport3').val();

        GenerateMidYearReport($evalYear);
        AddTrail('Generated Employee Report', localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
    });
    $('#generateReport4').on('click', function(){
        $evalYear = $('#evalYearReport4').val();

        GeneratePMRCompletionRateReport($evalYear);
        AddTrail('Generated Employee Report', localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
    });
}

function GenerateEmployeeReport(evalYear){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmployeeReport",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify({ evalYear: evalYear }),
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {

             $('#tblReport1').DataTable().destroy();

             $('#tblReport1').DataTable({
                 dom: 'Bfrtip',
                 buttons: [  
                {
                    extend:    'excelHtml5',
                    text:      '<i class="fa fa-file-excel-o"></i>',
                    titleAttr: 'Excel',
                    title: 'PMR Employees Information ' + moment().format('MM-DD-YYYY')
                }
                 ],
                bInfo: false,
                scrollY: "500px",
                scrollX: true,
                scrollCollapse: true,
                data: myData.data,
                columns: [
                {data: 'EvalYear'},
                {data: 'PMRStatus'},
                {data: 'EmpID'},
                {data: 'EmpName'},
                {data: 'HireDate'},
                {data: 'JobLevel'},
                {data: 'Position'},
                {data: 'Department'},
                {data: 'Division'},
                {data: 'SelfEmail'},
                {data: 'IDLineManager'},
                {data: 'LineManager'},
                {data: 'LineManagerEmail'},
                {data: 'IDLineManager2'},
                {data: 'LineManager2'},
                {data: 'LineManager2Email'},
                {data: 'Sec1Rate'},
                {data: 'Sec2Rate'},
                {data: 'Sec3Rate'},
                {data: 'PMRRate'},
                {data: 'PMRRateText'},
                {data: 'PMRCommentsEMP'},
                {data: 'PMRCommentsMGR'}
                ],
            });
         }
         else{
            swal({
                type: 'error',
                text: 'There was no record available for the selected evaluation year'
            });
        }
    },
    error: function (request, status, error) {
        alert(request.responseText);
    }
});
}

function GenerateGoalDetailsReport(evalYear){

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetGoalDetailsReport",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify({ evalYear: evalYear }),
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {

             $('#tblReport2').DataTable().destroy();

             $('#tblReport2').DataTable({
                dom: 'Bfrtip',
                buttons: [  
                {
                    extend:    'excelHtml5',
                    text:      '<i class="fa fa-file-excel-o"></i>',
                    titleAttr: 'Excel',
                    title: 'PMR Goal Details - ' + moment().format('MM-DD-YYYY')
                }
                ],
                bInfo: false,
                scrollY: "500px",
                scrollX: true,
                scrollCollapse: true,
                data: myData.data,
                columns: [
                {data: 'EvalYear'},
                {data: 'EmpID'},
                {data: 'PMRStatus'},
                {data: 'LastName'},
                {data: 'FirstName'},
                {data: 'JobLevel'},
                {data: 'Position'},
                {data: 'Department'},
                {data: 'Division'},
                {data: 'AppYear'},
                {data: 'GoalType'},
                {data: 'GoalDesc'},
                {data: 'GoalMeasure'},
                {data: 'GoalResult'},
                {data: 'CompDate'},
                {data: 'GoalStatus'},
                {data: 'Remarks'}
                ],
            });
         }
         else{
            swal({
                type: 'error',
                text: 'There was no record available for the selected evaluation year'
            });
        }
    },
    error: function (request, status, error) {
        alert(request.responseText);
    }
});
}

function GenerateMidYearReport(evalYear){
 $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/GetMidYearSummaryReport",
    contentType: "application/json; charset=utf-8",
    data: JSON.stringify({ evalYear: evalYear }),
    dataType: "json",
    success: function (data) {
        var myData = JSON.parse(data.d);
        if (myData.err == "0") {

         $('#tblReport3').DataTable().destroy();

         $('#tblReport3').DataTable({
            dom: 'Bfrtip',
            buttons: [  
            {
                extend:    'excelHtml5',
                text:      '<i class="fa fa-file-excel-o"></i>',
                titleAttr: 'Excel',
                title: 'PMR Mid Year Summary Report - ' + moment().format('MM-DD-YYYY')
            } ],
            bInfo: false,
            scrollY: "500px",
            scrollX: true,
            paging: false,
            scrollCollapse: true,
            data: myData.data,
            columns: [
            {data: 'EvalYear'},
            {data: 'division'},
            {data: 'GoalType'},
            {data: 'GoalCount'},
            {data: 'Status'}
            ],
        });
     }
     else{
        swal({
            type: 'error',
            text: 'There was no record available for the selected evaluation year'
        });
    }
},
error: function (request, status, error) {
    alert(request.responseText);
}
});
}

function GeneratePMRCompletionRateReport(evalYear){
 $.ajax({
    type: "POST",
    url: "/../Service/Portal.asmx/GetPMRCompletionRateReport",
    contentType: "application/json; charset=utf-8",
    data: JSON.stringify({ evalYear: evalYear }),
    dataType: "json",
    success: function (data) {
        var myData = JSON.parse(data.d);
        if (myData.err == "0") {

         $('#tblReport4').DataTable().destroy();

         $('#tblReport4').DataTable({
            dom: 'Bfrtip',
            buttons: [  
            {
                extend:    'excelHtml5',
                text:      '<i class="fa fa-file-excel-o"></i>',
                titleAttr: 'Excel',
                title: 'PMR Completion Rate Report - ' + moment().format('MM-DD-YYYY')
            } ],
            bInfo: false,
            scrollY: "500px",
            scrollX: true,
            paging: false,
            scrollCollapse: true,
            data: myData.data,
            columns: [
            {data: 'EvalYear'},
            {data: 'Division'},
            {data: 'Saved'},
            {data: 'Updated'},
            {data: 'Sent2App1'},
            {data: 'Sent2App2'},
            {data: 'Sent2Ratee'},
            {data: 'Sent2HR'}
            ],
        });
     }
     else{
        swal({
            type: 'error',
            text: 'There was no record available for the selected evaluation year'
        });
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