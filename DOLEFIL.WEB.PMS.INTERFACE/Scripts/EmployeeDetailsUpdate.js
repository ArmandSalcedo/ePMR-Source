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
            $(document).ajaxStart(function () {
                $("#loadingDiv").show();
            });

            $(document).ajaxStop(function () {
                setTimeout(function () {
                    $("#loadingDiv").hide();
                }, 1000)
            });

            $("button").click(function (event) {
                event.preventDefault();
            });
            InitEmployeeDetails()
            var isAdd = 0;
        }
        else {
            window.location.href = "/Forms/accessdenied.aspx";
        }
    }

    $('#file_upload').on('click', function () {
        $("#ExcelData").empty();
    });

    $("#btnUpload").click(function () {

        var files = document.getElementById('file_upload').files;

        if (files.length == 0) {

            alert("Please choose any file...");

            return;
        }

        var filename = files[0].name;

        var extension = filename.substring(filename.lastIndexOf(".")).toUpperCase();

        if (extension == '.XLS' || extension == '.XLSX') {

            excelFileToJSON(files[0]);

        } else {

            alert("Please select a valid excel file.");

        }

    });

    $('#btnSaveExcel').on('click', function () {
        var resultEle = document.getElementById("json-pmr");
        resultEle.style.display = 'none';

        var selectedValue = $('#GoalType').val();

        $.ajax({
            type: "POST",
            url: "/../Service/Portal.asmx/UploadGoalsJSON",
            async: false,
            data: JSON.stringify({ JsonStr: resultEle.value, GoalType: selectedValue, EmpId: $('#txtEmpIdUp').val() }),
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                var myData = JSON.parse(data.d);
                if (myData == "1") {
                    resp = 0;
                    swal({
                        type: "success",
                        text: "Goals, Competencies and IDP  have been successfully saved."
                    });

                }
                else {
                    resp = 1;
                    swal({
                        type: "error",
                        text: "Goals, Competencies and IDP  have been unsuccessfully saved.",
                        confirmButtonText: 'OK',
                    });
                }
            },
            error: function (xhr, err) {

                //alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
                //alert("responseText: " + xhr.responseText);
                swal({
                    type: "error",
                    text: "readyState: " + xhr.readyState + "\nstatus: " + xhr.status +
                          "\nresponseText: " + xhr.responseText,
                    confirmButtonText: 'OK',
                });
                resp = 1;
            }
        });
    });
    

    $('#btnDownloadExcel').click('click', function () {
        var selectedSection = $('#GoalType').val();
        var fileUrl = '/../excelTemplate';

        switch (selectedSection) {
            case '1':
                fileUrl = '../excelTemplate/section1.xlsx';
                break;
            case '2':
                fileUrl = '../excelTemplate/section2.xlsx';
                break;
            case '4':
                fileUrl = '../excelTemplate/section4.xlsx';
                break;
            default:
                alert('Please select a valid section.');
                return;
        }

        // Initiating file download
        window.location.href = fileUrl;
    });



    function excelFileToJSON(file) {
        try {
            var reader = new FileReader();
            reader.readAsBinaryString(file);
            reader.onload = function (e) {

                var data = e.target.result;
                var workbook = XLSX.read(data, {
                    type: 'binary'
                });
                var result = {};
                workbook.SheetNames.forEach(function (sheetName) {
                    var roa = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[sheetName], { defval: ' ' });
                    if (roa.length > 0) {
                        result[sheetName] = roa;
                    }

                });

                var resultEle = document.getElementById("json-pmr");
                resultEle.value = JSON.stringify(result, null, 4);
                resultEle.style.display = 'none';



                var columns = [];
                var columnNames = Object.keys(result.Sheet1[0]);
                for (var i in columnNames) {
                    columns.push({
                        data: columnNames[i],
                        title: columnNames[i]
                    });
                }

                $("#ExcelData").empty();
                //  $("#tableDiv").append('<table id="displayTable" class="display responsive nowrap" cellspacing="0" width="100%"><thead><tr>' + tableHeaders + '</tr></thead></table>');
                $("#ExcelData").append('<table id="displayTable" class="display" cellspacing="0" width="100%"></table>');

                $("#displayTable").dataTable({
                    //dom: 'Bfrtip',
                    //buttons: ['csv', 'excel'],
                    data: result.Sheet1,
                    columns: columns
                });
                //$('#btnUpdateCC').prop('disabled', false);
            }
        } catch (e) {
            console.error(e);
            //$('#btnUpdateCC').prop('disabled', true);
        }
    }

});

/*
------------------------------------------------------------------------------------
| This functions initializes employee master file and runs the required functions  |
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/
function InitEmployeeDetails() {
    InitTblEmployee();
    InitEmployeeNoInfo();
    InitTblLine1();
    InitTblLine2();
    GetDivisions();
    DisableText();
    $('#addDiv').hide();
    $('#btnSearchLineManager1').click(function () {
        $('#mdlLineManager1').modal('show');
    });

    $('#btnSearchLineManager2').click(function () {
        $('#mdlLineManager2').modal('show');
    });

    $('#btnEmployee').on('click', function () {
        $('#mdlEmployeeNoInfo').modal('show');
    });

    $('#mdlLineManager1').on('shown.bs.modal', function (e) {
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });
    $('#mdlLineManager2').on('shown.bs.modal', function (e) {
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });
    $('#mdlEmployeeNoInfo').on('shown.bs.modal', function (e) {
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });
    for (i = 2017; i < 2200; i++) {
        $('#txtEvalYear').append('<option value="' + i + '">' + i + '</option> ');
    }

    $("#txtHireDate").datepicker({
        changeMonth: true,
        changeYear: true,
        yearRange: "1900:2500",
    });

    $('#mdlEmployeeDetails').on('shown.bs.modal', function(){
       $('#txtEvalYear').val(CLDecrypt(localStorage.getItem("pms_evalYear"))); 
    })

    $('#mdlEmployeeDetails').on('hidden.bs.modal', function () {
        $('#txtSID').val('');
        $('#txtFullName').val('');
        $('#txtEmpId').val('');
        $('#txtLastName').val('');
        $('#txtFirstName').val('');
        $('#txtHireDate').val('01/01/2000');
        $('#txtJobLevel').val('SUPERVISOR');
        $('#txtPosition').val('');
        $('#txtDepartment').val('');
        $('#txtDivision').val('');
        $('#txtEmail').val('');
        $('#txtADAccount').val('');
        $('#txtLineManager1ID').val('');
        $('#txtLineManager1Name').val('');
        $('#txtLineManager1Email').val('');
        $('#txtLineManager2ID').val('');
        $('#txtLineManager2Name').val('');
        $('#txtLineManager2Email').val('');
        DeactivateInputReadOnly();
    });

    $('#btnCancel').on('click', function () {
        $('#mdlEmployeeDetails').modal('hide');
    });
    $('#btnClearLineManager1').on('click', function () {
        $('#txtLineManager1ID').val('');
        $('#txtLineManager1Name').val('');
        $('#txtLineManager1Email').val('');
    });

    $('#btnClearLineManager2').on('click', function () {
        $('#txtLineManager2ID').val('');
        $('#txtLineManager2Name').val('');
        $('#txtLineManager2Email').val('');
    });

    $('#btnClearEmployee').on('click', function () {
        $('#txtSID').val('');
        $('#txtFullName').val('');
        $('#txtEmpId').val('');
        $('#txtLastName').val('');
        $('#txtFirstName').val('');
        $('#txtHireDate').val('01/01/2000');
        $('#txtJobLevel').val('SUPERVISOR');
        $('#txtPosition').val('');
        $('#txtDepartment').val('');
        $('#txtDivision').val('');
        $('#txtEmail').val('');
        $('#txtADAccount').val('');
        $('#txtLineManager1ID').val('');
        $('#txtLineManager1Name').val('');
        $('#txtLineManager1Email').val('');
        $('#txtLineManager2ID').val('');
        $('#txtLineManager2Name').val('');
        $('#txtLineManager2Email').val('');
        ActivateInputReadOnly();
    })

    $('#addNewEmployee').on('click', function () {
        isAdd = 1;
        $('#mdlTitle').text('Add Employee');
        $('#txtEmpId').prop('readonly', false);
        $('#addDiv').show();
        $('#btnDeleteRecord').hide();
        ActivateInputReadOnly();
        $('#mdlEmployeeDetails').modal('show');
    });

    $('#changePMRStatus').on('click', function () {
        $('#mdlChangePMRStatus').modal('show');
    });

    $('#changeEditable').on('click', function () {
        $('#mdlChangeEditable').modal('show');
    });

    $('#UploadPMR').on('click', function () {
        $('#mdlUpload').modal('show');
    });

    $('#LogoutAll').on('click', function () {
        swal({
            text: 'Are you sure you want to log-out all employees?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            LogoutAllEmployees();
        })
    })

    $('#mdlChangePMRStatus').on('hidden.bs.modal', function () {
        $('#txtEmployeeId').val('');
        $('#cbxPMRStatus').val('None');
    });

    $('#btnCheckPMRStatus').on('click', function () {
        $empId = $('#txtEmployeeId').val();
        if ($('#txtEmployeeId').val() == '') {
            swal({
                type: 'error',
                text: 'Please input employee ID'
            });
        }
        else {
            CheckPMRHeaderStatus($('#txtEmployeeId').val());

            AddTrail('Checked PMR Status of ' + $empId, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
        }
    });

    $('#btnUpdatePMRStatus').on('click', function () {
        $empId = $('#txtEmployeeId').val();
        if ($('#txtEmployeeId').val() == '') {
            swal({
                type: 'error',
                text: 'Please input employee ID'
            });
        }
        else {
           // UpdatePMRStatus($('#txtEmployeeId').val(), $('#cbxPMRStatus').val());
            UpdatePMRStatusWithNotif($('#txtEmployeeId').val(), $('#cbxPMRStatus').val());


            AddTrail('Updated PMR Status of ' + $empId, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
        }
    });

    $('#btnCheckEditablePMRAccess').on('click', function () {
        $empId = $('#txtEmployeeIdEditablePMR').val();
        CheckEditFlagPerEmp($empId);

        AddTrail('Checked edit flag of ' + $empId, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
    });

    $('#btnUpdateEditablePMRAccess').on('click', function () {
        $empId = $('#txtEmployeeIdEditablePMR').val();
        $isEditable = $('#cbxPMRStatusEditablePMR').val();
        UpdateEditFlagPerEmp($empId, $isEditable);

        AddTrail('Updated edit flag of ' + $empId +' to ' + $isEditable, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
    });

    $('#btnUpdateEditFlagAccessDivision').on('click', function(){
        $division = $('#cbxDivisions option:selected').text();

        $isEditable = $('#cbxEditFlagStatusDivision').val();

        UpdateEditFlagPerDivision($division, $isEditable);
        AddTrail('Updated edit flag of ' + $division +' to ' + $isEditable, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
    });

    $('#btnDeleteRecord').on('click', function () {
        $empId = $('#txtEmpId').val();
        $lastName = $('#txtLastName').val();
        $firstName = $('#txtFirstName').val();
        $empName = $lastName + ', ' + $firstName;

        swal({
            text: 'Are you sure you want to delete record of ' + $empName + '?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            DeleteEmployeeRecord($empId);
        });
    });

    $('#btnSave').on('click', function () {
        $SID = $('#txtSID').val();
        $evalYear = $('#txtEvalYear').val();
        $empId = $('#txtEmpId').val();
        $lastName = $('#txtLastName').val();
        $firstName = $('#txtFirstName').val();
        $hireDate = $('#txtHireDate').val();
        $jobLevel = $('#txtJobLevel').val();
        $position = $('#txtPosition').val();
        $department = $('#txtDepartment').val();
        $division = $('#txtDivision').val();
        $selfEmail = $('#txtEmail').val();
        $adAccount = $('#txtADAccount').val();
        $idLineManager1 = $('#txtLineManager1ID').val();
        $idLineManager2 = $('#txtLineManager2ID').val();
        $nameLineManager1 = $('#txtLineManager1Name').val();
        $nameLineManager2 = $('#txtLineManager2Name').val();
        $emailLineManager1 = $('#txtLineManager1Email').val();
        $emailLineManager2 = $('#txtLineManager2Email').val();

        if ($empId != '' && $lastName != '' && $firstName != '' && $jobLevel != '') {
            if (isAdd == 0) {
                UpdateEmployeeDetails($empId, $lastName, $firstName, $hireDate, $jobLevel, $position, $department, $division, $selfEmail, $adAccount, $idLineManager1, $idLineManager2, $nameLineManager1, $nameLineManager2, $emailLineManager1, $emailLineManager2, localStorage.getItem('pms_username'), $('#txtBUGroup').val(), $('#cmbSession').val());
                AddTrail('Updated employee record of ' + $empId, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
            }
            else {
                AddEmployee($SID, $evalYear, $empId, $lastName, $firstName, $hireDate, $jobLevel, $position, $department, $division, $selfEmail, $adAccount, $idLineManager1, $idLineManager2, $nameLineManager1, $nameLineManager2, $emailLineManager1, $emailLineManager2, $('#txtBUGroup').val());
                AddTrail('Added new employee', localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
            }
        }
        else {
            swal({
                type: "error",
                text: "Please input the required fields",
            })
        }
    });
}

/*
-----------------------------------------------------------------------
| This functions initializes employee goals/idp for newly added users |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function InitEmpGoal(empId, evalYear) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/InitEmpGoal",
        data: JSON.stringify({ empId: empId, evalYear: evalYear }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData != "1") {
                swal({
                    type: 'error',
                    text: 'An error occured initializing default goals for employee'
                });

                $('#mdlEmployeeDetails').modal('hide');
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
-----------------------------------------------------------------------
| This functions initializes employee table                           |
| The table is initialized as jquery datatable and also uses ajax     |
| Reference: http://api.jquery.com/jquery.ajax/                       |
|            (Datatables) https://datatables.net/                     |
-----------------------------------------------------------------------
*/
function InitTblEmployee() {
    $('#tblEmployee').DataTable().destroy();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmployees",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#tblEmployee').DataTable({
                    scrollY: "350px",
                    scrollX: "250px",
                    scrollCollapse: true,
                    paging: true,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    { data: 'EmpID' },
                    { data: 'LastName' },
                    { data: 'FirstName' },
                    {
                        data: 'HireDate',
                        render: function (data, type, row) {
                            var formattedDate = moment(data).format("MM/DD/YYYY");
                            return formattedDate;
                        }
                    },
                    { data: 'JobLevel' },
                    { data: 'Position' },
                    { data: 'Department' },
                    { data: 'Division' },
                    { data: 'SelfEmail' },
                    { data: 'ADAccount' },
                    { data: 'IDLineManager', "bSearchable": false },
                    { data: 'LineManager', "bSearchable": false },
                    { data: 'LineManagerEmail', "bSearchable": false },
                    { data: 'IDLineManager2', "bSearchable": false },
                    { data: 'LineManager2', "bSearchable": false },
                    { data: 'LineManager2Email', "bSearchable": false },
                    { data: 'BUGroup', "bSearchable": false },
                    { data: 'UserDefined3', "bSearchable": false }
                    ],
                });
            }
            else {
                alert("Failed to retrieve list");
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    })
    .done(function () {
        var table = $('#tblEmployee').DataTable();

        $('#txtEmpId').prop('readonly', true);
        $('#tblEmployee tbody').off('click');

        $('#tblEmployee tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            var formattedDate = moment(tbData.HireDate).format("MM/DD/YYYY");

            $('#txtEmpId').prop('readonly', true);
            $('#txtEmpId').val(tbData.EmpID);
            $('#txtLastName').val(tbData.LastName);
            $('#txtFirstName').val(tbData.FirstName);
            $('#txtHireDate').val(moment(tbData.HireDate).format("MM/DD/YYYY"));
            $('#txtJobLevel').val(tbData.JobLevel);
            $('#txtPosition').val(tbData.Position);
            $('#txtDepartment').val(tbData.Department);
            $('#txtDivision').val(tbData.Division);
            $('#txtEmail').val(tbData.SelfEmail);
            $('#txtADAccount').val(tbData.ADAccount);
            $('#txtLineManager1ID').val(tbData.IDLineManager);
            $('#txtLineManager1Name').val(tbData.LineManager);
            $('#txtLineManager1Email').val(tbData.LineManagerEmail);
            $('#txtLineManager2ID').val(tbData.IDLineManager2);
            $('#txtLineManager2Name').val(tbData.LineManager2);
            $('#txtLineManager2Email').val(tbData.LineManager2Email);

            $('#mdlTitle').text('Update Employee Details');
            $('#addDiv').hide();
            $('#btnDeleteRecord').show();
            $('#mdlEmployeeDetails').modal('show');
            $('#txtBUGroup').val(tbData.BUGroup);
            $('#cmbSession').val(tbData.UserDefined3);

            isAdd = 0;
        });
    });
}

/*
-----------------------------------------------------------------------
| This functions adds employee                                        |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
|            (Datatables) https://datatables.net/                     |
-----------------------------------------------------------------------
*/
function AddEmployee(SID, evalYear, empId, lastName, firstName, hireDate, jobLevel, position, department, division, selfEmail, adAccount, idLineManager1, idLineManager2, nameLineManager1, nameLineManager2, emailLineManager1, emailLineManager2, BUGroup) {
    swal({
        text: 'Are you sure you want to update of ' + lastName +', '+ firstName + ' employee details?',
        type: 'info',
        showCancelButton: true,
        animation: false,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Confirm'
    }).then(function () {
        $.ajax({
            type: "POST",
            url: "/../Service/Portal.asmx/AddEmployee",
            data: JSON.stringify({ SID: SID, evalYear: evalYear, empId: empId, lastName: lastName, firstName: firstName, hireDate: hireDate, jobLevel: jobLevel, position: position, department: department, division: division, selfEmail: selfEmail, adAccount: adAccount, idLineManager1: idLineManager1, idLineManager2: idLineManager2, nameLineManager1: nameLineManager1, nameLineManager2: nameLineManager2, emailLineManager1: emailLineManager1, emailLineManager2: emailLineManager2, BUGroup: BUGroup }),
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                var myData = JSON.parse(data.d);
                if (myData == "1") {
                    swal({
                        type: 'success',
                        text:  lastName +', '+ firstName + "'s employee details has been successfuly added"
                    }).then(function () {
                        InitEmpGoal(empId, evalYear);
                    });
                    $('#mdlEmployeeDetails').modal('hide');
                    InitTblEmployee(localStorage.getItem("pms_evalYear"));
                    InitEmployeeNoInfo();
                }
                else {
                    swal({
                        type: 'error',
                        text: 'Failed to add ' + lastName +', '+ firstName + "'s employee details"
                    });
                    $('#mdlEmployeeDetails').modal('hide');
                }
            },
            error: function (xhr, err) {
                alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
                alert("responseText: " + xhr.responseText);
            }
        });

        isAdd = 0;
    })
}

/*
-----------------------------------------------------------------------
| This functions updates employee details                             |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
|            (Datatables) https://datatables.net/                     |
-----------------------------------------------------------------------
*/
function UpdateEmployeeDetails(empId, lastName, firstName, hireDate, jobLevel, position, department, division, selfEmail, adAccount, idLineManager1, idLineManager2, nameLineManager1, nameLineManager2, emailLineManager1, emailLineManager2, username,BUGroup,session) {
    swal({
        text: 'Are you sure you want to update of '  + lastName +', '+ firstName +  ' employee details?',
        type: 'info',
        showCancelButton: true,
        animation: false,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Confirm'
    }).then(function () {
        $.ajax({
            type: "POST",
            url: "/../Service/Portal.asmx/UpdateEmployeeDetails",
            data: JSON.stringify({ empId: empId, lastName: lastName, firstName: firstName, hireDate: hireDate, jobLevel: jobLevel, position: position, department: department, division: division, selfEmail: selfEmail, adAccount: adAccount, idLineManager1: idLineManager1, idLineManager2: idLineManager2, nameLineManager1: nameLineManager1, nameLineManager2: nameLineManager2, emailLineManager1: emailLineManager1, emailLineManager2: emailLineManager2, username: CLDecrypt(username), BUGroup: BUGroup, session: session }),
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                var myData = JSON.parse(data.d);
                if (myData == "1") {
                    swal({
                        type: 'success',
                        text:   lastName +', '+ firstName + "'s employee details has been successfuly updated"
                    });
                    $('#mdlEmployeeDetails').modal('hide');
                    InitTblEmployee(localStorage.getItem("pms_evalYear"));
                    InitTblLine1();
                    InitTblLine2();
                }
                else {
                    swal({
                        type: 'error',
                        text: 'Failed to update '  + lastName +', '+ firstName + "'s employee dateils"
                    })
                }
            },
            error: function (xhr, err) {
                alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
                alert("responseText: " + xhr.responseText);
            }
        });
    })

    isAdd = 0;
}

/*
-----------------------------------------------------------------------
| This functions initializes 1st line manager table                   |
| The table is initialized as jquery datatable and also uses ajax     |
| Reference: http://api.jquery.com/jquery.ajax/                       |
|            (Datatables) https://datatables.net/                     |
-----------------------------------------------------------------------
*/
function InitTblLine1() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetLineManagers",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#tblLineManager1').DataTable().destroy();

                $('#tblLineManager1').DataTable({
                    scrollY: "250px",
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    { data: 'EmpID' },
                    { data: 'EmpName' },
                    { data: 'SelfEmail' }
                    ]
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'Failed to retrieve employee list'
                })
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    })
    .done(function () {
        var table = $('#tblLineManager1').DataTable();
        $('#tblLineManager1 tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            $('#txtLineManager1ID').val(tbData.EmpID);
            $('#txtLineManager1Name').val(tbData.EmpName);
            $('#txtLineManager1Email').val(tbData.SelfEmail)
            $('#mdlLineManager1').modal('hide');
        });
    });
}

/*
-----------------------------------------------------------------------
| This functions initializes 2nd line manager table                   |
| The table is initialized as jquery datatable and also uses ajax     |
| Reference: http://api.jquery.com/jquery.ajax/                       |
|            (Datatables) https://datatables.net/                     |
-----------------------------------------------------------------------
*/
function InitTblLine2() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetLineManagers",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#tblLineManager2').DataTable().destroy();
                $('#tblLineManager2').DataTable({
                    scrollY: "250px",
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    { data: 'EmpID' },
                    { data: 'EmpName' },
                    { data: 'SelfEmail' }
                    ]
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'Failed to retrieve employee list'
                })
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    })
    .done(function () {
        var table = $('#tblLineManager2').DataTable();
        $('#tblLineManager2 tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            $('#txtLineManager2ID').val(tbData.EmpID);
            $('#txtLineManager2Name').val(tbData.EmpName);
            $('#txtLineManager2Email').val(tbData.SelfEmail)
            $('#mdlLineManager2').modal('hide');
        });
    });
}

/*
-----------------------------------------------------------------------
| This functions is used to disable text fields                       |
| Reference: http://api.jquery.com/                                   |
-----------------------------------------------------------------------
*/
function DisableText() {
    $('#txtLineManager1ID').prop("readonly", true);
    $('#txtLineManager1Name').prop("readonly", true);
    $('#txtLineManager1Email').prop("readonly", true);
    $('#txtLineManager2ID').prop("readonly", true);
    $('#txtLineManager2Name').prop("readonly", true);
    $('#txtLineManager2Email').prop("readonly", true);
}

/*
-----------------------------------------------------------------------
| This functions is used check the PMR Status of a user               |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function CheckPMRHeaderStatus(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/CheckPMRHeaderStatus",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == '0') {
                swal({
                    type: 'info',
                    text: 'Current PMR Status: ' + myData.data[0]["status"]
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'Employee not found, please check employee ID'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
-----------------------------------------------------------------------
| This functions updates PMR Status of a user                         |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function UpdatePMRStatus(empId, pmsStatus) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdatePMRStatus",
        data: JSON.stringify({ empId: empId, pmsStatus: pmsStatus }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                swal({
                    type: 'success',
                    text: 'PMR Status has been successfuly updated'
                });

                $('#mdlChangePMRStatus').modal('hide');
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in updating PMR status, please try again'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

//function GetAdFromID(empId) {
//    return new Promise((resolve, reject) => {
//        $.ajax({
//            type: "POST",
//            url: "/../Service/Portal.asmx/GetAd",
//            data: JSON.stringify({ empId: empId }),
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            async: false,
//            success: function (data) {
//                var myData = JSON.parse(data.d);
//                if (myData.err == "0") {
//                    resolve(myData.data[0]["ADAccount"]);
//                } else {
//                    reject(new Error("Error code: " + myData.err));
//                }
//            },
//            error: function (request, status, error) {
//                reject(new Error(request.responseText));
//            }
//        });
//    });
//}

function LogoutAllEmployees() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/LogoutAllEmployees",
        data: JSON.stringify(),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        async: false,
        success: function (data) {
            if (data.d = '1') {
                swal({
                    type: 'success',
                    text: 'All employees has been successfuly logged out'
                });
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

function UpdatePMRStatusWithNotif(empId, pmsStatus) {

    var adfromId = '';
    var vL1 = '';
    var vL2 = '';
    

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        async: false,
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                adfromId = myData.data[0]["ADAccount"];
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
    

    var eEmpId = CLEncrypt(empId);
    var eAd = CLEncrypt(adfromId);
    var eAdL1 = '';
    var eAdL2 = '';


    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/CheckAccount",
        data: JSON.stringify({ adAccount: adfromId }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {
                eAdL1 = CLEncrypt(myData.data[0]["L1Ad"]);
                eAdL2 = CLEncrypt(myData.data[0]["L2Ad"]);
            }

        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });


    var myFormData = {
        empId: empId,
        eEmpId: eEmpId,
        eAd: eAd,
        eAdL1: eAdL1,
        eAdL2: eAdL2,
        pmsStatus: pmsStatus
    };

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdatePMRStatusWithNotif",
        data: JSON.stringify(myFormData),
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                swal({
                    type: 'success',
                    text: 'PMR Status has been successfuly updated'
                });

                $('#mdlChangePMRStatus').modal('hide');
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in updating PMR status, please try again'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });

 
}

/*
-----------------------------------------------------------------------
| This functions checks if edit flag status of a user                 |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function CheckEditFlagPerEmp(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/CheckEditFlagPerEmp",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == '0') {
                if (myData.data[0]["EditFlag"] == '1'){
                    swal({
                        type: 'info',
                        text: 'Current edit access: Granted'
                    });
                }
                else{
                    swal({
                        type: 'info',
                        text: 'Current edit access: Not Granted'
                    });
                }
            }
            else{
                swal({
                    type: 'error',
                    text: 'Employee not found, please check employee ID'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
-----------------------------------------------------------------------
| This functions updated if edit flag status of a user                |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function UpdateEditFlagPerEmp(empId, isEditable) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdateEditFlagPerEmp",
        data: JSON.stringify({ empId: empId, isEditable: isEditable }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                swal({
                    type: 'success',
                    text: 'Edit flag has been successfuly updated'
                });

                $('#mdlChangeEditable').modal('hide');
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in updating edit flag, please try again'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
-----------------------------------------------------------------------
| This functions updated if edit flag status of a division            |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function UpdateEditFlagPerDivision(division, isEditable){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdateEditFlagPerDivision",
        data: JSON.stringify({ division: division, isEditable: isEditable }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                swal({
                    type: 'success',
                    text: 'Edit flag has been successfuly updated'
                });

                $('#mdlChangeEditable').modal('hide');
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in updating edit flag, please try again'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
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

/*
-----------------------------------------------------------------------
| This functions initializes users to be added by HR                  |
| The table is initialized as jquery datatable and also uses ajax     |
| Reference: http://api.jquery.com/jquery.ajax/                       |
|            (Datatables) https://datatables.net/                     |
-----------------------------------------------------------------------
*/
function InitEmployeeNoInfo() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmployeeNoInfo",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err = '0') {
                $('#tblEmployeeNoInfo').DataTable().destroy();

                $('#tblEmployeeNoInfo').DataTable({
                    scrollY: "500px",
                    scrollX: true,
                    scrollCollapse: true,
                    bInfo: false,
                    paging: false,
                    searching: true,
                    data: myData.data,
                    columns: [

                    { data: 'sID' },
                    { data: 'EmpID' },
                    { data: 'LastName' },
                    { data: 'FirstName' },
                    { data: 'uname' }
                    ]
                });
            }
            else {
                $('#tblEmployeeNoInfo').DataTable().ajax.reload();
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    })
    .done(function () {
        var table = $('#tblEmployeeNoInfo').DataTable();
        $('#tblEmployeeNoInfo tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();

            $('#txtSID').val(tbData.sID);
            $('#txtEmpId').val(tbData.EmpID);
            $('#txtLastName').val(tbData.LastName);
            $('#txtFirstName').val(tbData.FirstName);
            $('#txtADAccount').val(tbData.uname);
            $('#mdlEmployeeNoInfo').modal('hide');
            DeactivateInputReadOnly();
        });
    });
}

/*
-----------------------------------------------------------------------
| This functions deletes an employee record                           |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function DeleteEmployeeRecord(empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteEmployee",
        data: JSON.stringify({ empId: empId }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                swal({
                    type: 'success',
                    text: 'Employee record have been successfuly removed'
                });
                $('#mdlEmployeeDetails').modal('hide');
                AddTrail('Deleted Employee record of ' + empId, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
                InitTblEmployee();
                InitEmployeeNoInfo();
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });

    isAdd = 0;
}

/*
-----------------------------------------------------------------------
| This functions gets all divisions and populate in into combo box    |
| Uses ajax                                                           |
| Reference: http://api.jquery.com/jquery.ajax/                       |
-----------------------------------------------------------------------
*/
function GetDivisions(){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetDivisions",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                for (var i = 0; i < myData.data.length; i++) {
                    $('#cbxDivisions').append('<option value=' + myData.data[i]["DIVISION"] + ' >' + myData.data[i]["DIVISION"] + '</option>');
                }
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
---------------------------------------------------------
| This functions puts targeted element as read only     |
---------------------------------------------------------
*/
function ActivateInputReadOnly() {
    $('#txtEmpId').prop('readonly', true);
    $('#txtLastName').prop('readonly', true);
    $('#txtFirstName').prop('readonly', true);
    $('#txtHireDate').prop('readonly', true);
    $('#txtJobLevel').prop('readonly', true);
    $('#txtPosition').prop('readonly', true);
    $('#txtDepartment').prop('readonly', true);
    $('#txtDivision').prop('readonly', true);
    $('#txtEmail').prop('readonly', true);
    $('#txtADAccount').prop('readonly', true);
}

/*
------------------------------------------------------------
| This functions deactives targeted element from read only |
------------------------------------------------------------
*/
function DeactivateInputReadOnly() {
    $('#txtEmpId').prop('readonly', false);
    $('#txtLastName').prop('readonly', false);
    $('#txtFirstName').prop('readonly', false);
    $('#txtHireDate').prop('readonly', false);
    $('#txtJobLevel').prop('readonly', false);
    $('#txtPosition').prop('readonly', false);
    $('#txtDepartment').prop('readonly', false);
    $('#txtDivision').prop('readonly', false);
    $('#txtEmail').prop('readonly', false);
    $('#txtADAccount').prop('readonly', false);
}