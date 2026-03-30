<%@ Page Title="Employee Information Maintenance" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="EmployeeDetailsUpdate.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.EmployeeDetailsUpdate" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <style>
        #tblEmployee:hover {
            cursor: pointer;
        }

        #changePMRStatus:hover {
            cursor: pointer;
        }

        #addNewEmployee:hover {
            cursor: pointer;
        }

        #changeEditable:hover {
            cursor: pointer;
        }

        #LogoutAll:hover {
            cursor: pointer;
        }   

        #UploadPMR:hover {
            cursor: pointer;
        }        

        #tblEmployeeNoInfo:hover {
            cursor: pointer;
        }

        #tblLineManager1:hover {
            cursor: pointer;
        }

        #tblLineManager2:hover {
            cursor: pointer;
        }

        body {
            font: tahoma;
            margin: 0;
            padding: 0;
            color: #333;
            background-color: #fff;
        }

        .form-group {
            margin-bottom: 10px;
        }

        .card-block {
            font-size: 12px;
        }

        .form-control {
            font-size: 12px;
        }

        .card {
            border-color: #428bca;
            box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.2), 0 10px 20px 0 rgba(0, 0, 0, 0.19);
        }

        .card-header {
            background-color: #428bca;
            box-shadow: 0 10px 15px 0 rgba(0, 0, 0, 0.2), 0 10px 15px 0 rgba(0, 0, 0, 0.19);
            margin-bottom: 10px;
        }
        .modal-lg{
            max-width:100%;
        }


        thead > tr > th {
            font-size: 11px;
        }

        tbody > tr > td {
            font-size: 10px;
        }
    </style>

    <div class="container-fluid" style="margin-top: 2cm;">

        <div class="card">
            <div class="card-header">
                <div class="row">
                    <div class="col-md-6">
                        Employees
                    </div>
                    <div class="col-md-1">
                    </div>
                    <div class="col-md-1">
                       <div id="LogoutAll" style="font-size: 10px;">
                           <i class="fa fa-power-off" aria-hidden="true"></i>
                           Logout All
                       </div>
                   </div>
                    <div class="col-md-1">
                        <div id="UploadPMR" style="font-size: 10px;">
                            <i class="fa fa-upload" aria-hidden="true"></i>
                            Upload PMR
                        </div>
                    </div>
                    <div class="col-md-1">
                        <div id="changeEditable" style="font-size: 11px;">
                            <i class="fa fa-pencil-square-o" aria-hidden="true"></i>
                            Edit PMR
                        </div>
                    </div>
                    <div class="col-md-1">
                        <div id="changePMRStatus" style="font-size: 11px;">
                            <i class="fa fa-pencil-square-o" aria-hidden="true"></i>
                            PMR Status
                        </div>
                    </div>
                    <div class="col-md-1">
                        <div id="addNewEmployee" style="font-size: 11px;">
                            <i class="fa fa-plus-circle" aria-hidden="true"></i>
                            Add Record
                        </div>
                    </div>
                </div>
            </div>
            <div class="card-block" style="margin-bottom: 15px;">
                <br />
                <table id="tblEmployee" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                    <thead class="table-primary">
                        <tr>
                            <th>ID #</th>
                            <th>Last Name</th>
                            <th>First Name</th>
                            <th>HireDate</th>
                            <th>JobLevel</th>
                            <th>Position</th>
                            <th>Department</th>
                            <th>Division</th>
                            <th>E-mail</th>
                            <th>AD Account</th>
                            <th>1st Line ID#</th>
                            <th>1st Line Name</th>
                            <th>1st Line Email</th>
                            <th>2nd Line ID#</th>
                            <th>2nd Line Name</th>
                            <th>2nd Line Email</th>
                            <th>BU Group</th>
                        </tr>
                    </thead>
                </table>
            </div>
        </div>
    </div>

    <div class="modal fade bd-example-modal-lg" id="mdlEmployeeDetails" tabindex="0" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-lg" role="document">
            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6 class="modal-title" id="mdlTitle">Select Employee</h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="container-fluid">
                    <div class="modal-body" style="font-size: 11px;">

                        <div class="row">
                            <div class="col-md-6">
                                <div id="addDiv" style="margin-bottom: 10px;">

                                    <div class="row" style="margin-bottom: 10px;">
                                        <div class="col-3">
                                            <label for="txtSID">SID: </label>
                                        </div>
                                        <div class="col-9">
                                            <input readonly="readonly" type="text" id="txtSID" class="form-control form-control-sm" placeholder="SID" />
                                        </div>
                                    </div>

                                    <div class="form-group row" style="margin-bottom: 10px;">
                                        <div class="col-9">
                                        </div>
                                        <div class="col-1">
                                            <button id="btnEmployee" class="btn btn-primary btn-sm"><i class="fa fa-search" aria-hidden="true"></i></button>
                                        </div>
                                        <div class="col-1">
                                            <button id="btnClearEmployee" class="btn btn-danger btn-sm"><i class="fa fa-times-circle" aria-hidden="true"></i></button>
                                        </div>
                                    </div>

                                    <div class="form-group row">
                                        <div class="col-3">
                                            <label for="txtEvalYear">Evaluation Year: </label>
                                        </div>
                                        <div class="col-9">
                                            <select class="custom-select form-control form-control-sm" id="txtEvalYear">
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtEmpId">ID #: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtEmpId" placeholder="Employee ID #" class="form-control form-control-sm" />
                                    </div>
                                </div>

                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtLastName">Last Name: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtLastName" placeholder="Last name" class="form-control form-control-sm" />
                                    </div>
                                </div>

                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtFirstName">First Name: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtFirstName" placeholder="First name" class="form-control form-control-sm" />
                                    </div>
                                </div>

                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtHireDate">Hire Date: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtHireDate" placeholder="Hire date" class="form-control form-control-sm" />
                                    </div>
                                </div>

                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtJobLevel">Job Level: </label>
                                    </div>
                                    <div class="col-9">
                                        <select class="custom-select form-control form-control-sm" id="txtJobLevel">
                                            <option value="SUPERVISOR">Supervisor</option>
                                            <option value="SUPERINTENDENT">Superintendent</option>
                                            <option value="MANAGER">Manager</option>
                                            <option value="DIRECTOR">Director</option>
                                        </select>
                                    </div>
                                </div>

                                <div class="form-group row" style="margin-bottom: 25px;">
                                    <div class="col-3">
                                        <label for="txtPosition">Position: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtPosition" placeholder="Position" class="form-control form-control-sm" />
                                    </div>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtDepartment">Department: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtDepartment" placeholder="Department" class="form-control form-control-sm" />
                                    </div>
                                </div>

                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtDivision">Division: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtDivision" placeholder="Division" class="form-control form-control-sm" />
                                    </div>
                                </div>

                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtEmail">Email: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtEmail" placeholder="Email" class="form-control form-control-sm" />
                                    </div>
                                </div>
                                <div class="form-group row" style="margin-bottom: 30px;">
                                    <div class="col-3">
                                        <label for="txtADAccount">AD Account: </label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" id="txtADAccount" placeholder="AD Account" class="form-control form-control-sm" />
                                    </div>
                                </div>
                                <div class="form-group row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label for="txtJobLevel">BU Group: </label>
                                    </div>
                                    <div class="col-9">
                                        <select class="custom-select form-control form-control-sm" id="txtBUGroup">
                                            <option value="DFL">Dolefil</option>
                                            <option value="DAH">Dole Asia</option>
                                            <option value="NAM">North America</option>
                                            <option value="GLB">Global</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="form-group row">
                            <div class="col-2">
                                <label>Line Manager 1</label>
                            </div>
                            <div class="col-2">
                                <input type="text" id="txtLineManager1ID" class="form-control form-control-sm" />
                            </div>
                            <div class="col-3">
                                <input type="text" id="txtLineManager1Name" class="form-control form-control-sm" />
                            </div>
                            <div class="col-3">
                                <input type="text" id="txtLineManager1Email" class="form-control form-control-sm" />
                            </div>
                            <div class="col-2">
                                <button id="btnSearchLineManager1" class="btn btn-primary btn-sm"><i class="fa fa-search" aria-hidden="true"></i></button>
                                <button id="btnClearLineManager1" class="btn btn-danger btn-sm"><i class="fa fa-times-circle" aria-hidden="true"></i></button>
                            </div>
                        </div>

                        <div class="form-group row">

                            <div class="col-2">
                                <label>Line Manager 2</label>
                            </div>
                            <div class="col-2">
                                <input type="text" id="txtLineManager2ID" class="form-control form-control-sm" />
                            </div>
                            <div class="col-3">
                                <input type="text" id="txtLineManager2Name" class="form-control form-control-sm" />
                            </div>
                            <div class="col-3">
                                <input type="text" id="txtLineManager2Email" class="form-control form-control-sm" />
                            </div>
                            <div class="col-2">
                                <button id="btnSearchLineManager2" class="btn btn-primary btn-sm"><i class="fa fa-search" aria-hidden="true"></i></button>
                                <button id="btnClearLineManager2" class="btn btn-danger btn-sm"><i class="fa fa-times-circle" aria-hidden="true"></i></button>
                            </div>
                        </div>
                        <br />

                        <div class="row">
                            <div class="col-2">
                                <input type="button" id="btnDeleteRecord" class="btn btn-sm btn-outline-danger" value="Delete Record" />
                            </div>
                            <div class="col-6"></div>
                            <div class="col-4">
                                <input type="button" id="btnSave" class="btn btn-sm btn-primary" value="Save" />
                                <input type="button" id="btnCancel" class="btn btn-sm btn-danger" value="Cancel" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- LINE MANAGERS MODAL-->
    <div class="modal fade bd-example-modal-lg" id="mdlLineManager1" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-lg" role="document">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h5 class="modal-title" id="mdlTitleLine1">Line Manager 1</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <table id="tblLineManager1" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                        <thead class="table-primary">
                            <tr>
                                <th>ID #</th>
                                <th>Name</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div>

                <div class="modal fade bd-example-modal-lg" id="mdlUpload" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static" style="max-width:inherit;">
                    <div class="modal-dialog modal-lg" role="document" style="max-width:98%;">
                        <div class="modal-content">
                            <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                                Upload
                                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            </div>
                            <div class="modal-body" style="text-align: center; font-size: 11px">
                                <div class="container-fluid">
                                    <input type="file" id="file_upload" />
                                    <div style="margin-top:10px;">
                                        <input id="txtEmpIdUp" placeholder="EmpId" class="form-control form-control-sm" type="text" />
                                    </div>
                                    <select id="GoalType" class="form-control form-control-sm" style="margin-top:10px;">
                                        <option value="1">Section I</option>
                                        <option value="2">Section II</option>
                                        <option value="4">Section IV</option>
                                    </select>
                                    <div id="ExcelData" style="text-align:left; vertical-align: middle; margin-top:10px;"></div>
                                    <textarea id="json-pmr" style="display:none;height:500px;width:350px;"></textarea>
                                    <div style="margin-top:50px; margin-bottom:10px;margin-right:100px;">
                                        <input id="btnUpload" class="btn btn-success btn-sm" style="position:absolute;right:10px;bottom:10px;" type="button" value="Upload" />
                                    </div>
                                    <div style="margin-top:50px; margin-bottom:10px;margin-right:150px;">
                                        <input id="btnDownloadExcel" class="btn btn-success btn-sm" style="position:absolute;right:155px;bottom:10px;" type="button" value="Download Section" />
                                    </div>
                                    <div style="margin-top:50px; margin-bottom:10px;margin-right:100px;">
                                        <input id="btnSaveExcel" class="btn btn-success btn-sm" style="position:absolute;right:90px;bottom:10px;" type="button" value="Save" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

    <div class="modal fade bd-example-modal-lg" id="mdlLineManager2" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-lg" role="document">
            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h5 class="modal-title" id="mdlTitleLine2">Line Manager 2</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <table id="tblLineManager2" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                        <thead class="table-primary">
                            <tr>
                                <th>ID #</th>
                                <th>Name</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div>
    <!-- LINE MANAGERS MODAL-->

    <!-- ACCOUNTS MODAL -->
    <div class="modal fade bd-example-modal-md" id="mdlEmployeeNoInfo" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-md" role="document" style="max-width:100%;">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h5 class="modal-title" id="mdlTitleAccount">Accounts </h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <table id="tblEmployeeNoInfo" class="table table-hover table-bordered nowrap" style="width: 100%;">
                        <thead class="table-primary">
                            <tr>
                                <th>SID</th>
                                <th>Employee ID#</th>
                                <th>Last Name</th>
                                <th>First Name</th>
                                <th>AD Account</th>
                            </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!--                -->

    <!-- Change PMR Status Modal -->
    <div class="modal fade sm-example-modal-sm" id="mdlChangePMRStatus" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-sm" role="document">
            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <div class="modal-title">Change PMR Status</div>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body" style="font-size: 10px;">
                    <div class="container-fluid">
                        <div class="form-group">Per Employee</div>
                        <div class="form-group" style="margin-bottom: 10px">
                            <input type="text" id="txtEmployeeId" class="form-control form-control-sm" placeholder="Employee ID#" />
                        </div>

                        <div class="form-group" style="margin-bottom: 10px">
                            <select class='custom-select form-control-sm' id="cbxPMRStatus" style="font-size: 11px;">
                                <option value='Updated'>Updated</option>
                                <option value='Saved'>Saved</option>
                                <option value='Sent2Ratee'>Sent2Ratee</option>
                                <option value='Sent2App1'>Sent2App1</option>
                                <option value='Sent2App2'>Sent2App2</option>
                                <option value='Sent2HR'>Sent2HR</option>
                            </select>
                        </div>

                        <div class="form-group row">
                            <div class="col-6">
                                <input type="button" id="btnCheckPMRStatus" class="btn btn-sm btn-primary" value="Check Status" style="font-size: 11px;" />
                            </div>
                            <div class="col-6">
                                <input type="button" id="btnUpdatePMRStatus" class="btn btn-sm btn-primary" value="Update Status" style="font-size: 11px;" />
                            </div>
                        </div>

                        <br>
                        <hr>
                        <br>

                        <div class="form-group">Per Department</div>
                        <div class="form-group" style="margin-bottom: 10px">
                            <select class='custom-select form-control-sm' id="cbxDepartment" style="font-size: 11px; width: 100%;">
                                <option value="1">Applications</option>
                                <option value="1">Agri</option>
                                <option value="1">Industrial Operations</option>
                                <option value="1">Laboratory</option>
                            </select>
                        </div>
                    
                        <div class="form-group" style="margin-bottom: 10px">
                            <select class='custom-select form-control-sm' id="cbxDeptStatus" style="font-size: 11px;">
                                <option value='Updated'>Updated</option>
                                <option value='Saved'>Saved</option>
                                <option value='Sent2Ratee'>Sent2Ratee</option>
                                <option value='Sent2App1'>Sent2App1</option>
                                <option value='Sent2App2'>Sent2App2</option>
                                <option value='Sent2HR'>Sent2HR</option>
                            </select>
                        </div>

                         <div class="form-group row">
                             <div class="col-6">
                                 <input type="button" id="btnCheckPMRStatusDept" class="btn btn-sm btn-primary" value="Check Status" style="font-size: 11px;" />
                             </div>
                             <div class="col-6">
                                 <input type="button" id="btnUpdatePMRStatusDept" class="btn btn-sm btn-primary" value="Update Status" style="font-size: 11px;" />
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- -->

    <!-- Change Editable Access Modal -->
    <div class="modal fade sm-example-modal-sm" id="mdlChangeEditable" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-sm" role="document">
            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <div class="modal-title">Edit Access</div>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body" style="font-size: 10px;">
                    <div class="container-fluid">
                        <div class="form-group" style="margin-bottom: 10px">
                            <input type="text" id="txtEmployeeIdEditablePMR" class="form-control form-control-sm" placeholder="Employee ID#" />
                        </div>

                        <div class="form-group" style="margin-bottom: 10px">
                            <select class='custom-select form-control-sm' id="cbxPMRStatusEditablePMR" style="font-size: 11px;">
                                <option value='1'>Grant Access</option>
                                <option value='0'>Refuse Access</option>
                            </select>
                        </div>

                        <div class="form-group row">
                            <div class="col-6">
                                <input type="button" id="btnCheckEditablePMRAccess" class="btn btn-sm btn-primary" value="Check Access" style="font-size: 11px;" />
                            </div>
                            <div class="col-6">
                                <input type="button" id="btnUpdateEditablePMRAccess" class="btn btn-sm btn-primary" value="Update Access" style="font-size: 11px;" />
                            </div>
                        </div>
                        <hr />
                        <div class="form-group" style="margin-bottom: 10px">
                            <select class='custom-select form-control-sm' id="cbxDivisions" style="font-size: 11px;">
                            </select>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px">
                            <select class='custom-select form-control-sm' id="cbxEditFlagStatusDivision" style="font-size: 11px;">
                                <option value='1'>Grant Access</option>
                                <option value='0'>Refuse Access</option>
                            </select>
                        </div>

                        <div class="form-group row">
                            <div class="col-6">
                            </div>
                            <div class="col-6">
                                <input type="button" id="btnUpdateEditFlagAccessDivision" class="btn btn-sm btn-primary" value="Update Access" style="font-size: 11px;" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- -->

    <!-- LOADING MODAL -->
    <style>
        #loadingDiv {
            position: fixed;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            top: 0;
            z-index: 100;
            background-color: lightgray;
            background: rgba(255,255,255,0.5);
        }

        .plus {
            display: flex;
            margin: 0 auto;
            z-index: 100;
            opacity: 1;
        }
    </style>
    <div id="loadingDiv">
        <img src="/../Images/Double%20Ring.gif" class="plus" />
    </div>

    <!-- Loading modal -->
    <script src="../Scripts/excellib.min.js"></script>
    <script src="/../Scripts/EmployeeDetailsUpdate.js?v=<%=ConfigurationManager.AppSettings("VersionNumber")%>"></script>

</asp:Content>