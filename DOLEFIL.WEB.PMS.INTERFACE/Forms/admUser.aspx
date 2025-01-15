<%@ Page Title="User Maintenance" Language="vb" AutoEventWireup="false" MasterPageFile="~/Admin.Master" CodeBehind="admUser.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.admUser" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <style>
        body {
            font-size: 11px;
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

        thead > tr > th {
            font-size: 11px;
        }

        tbody > tr > td {
            font-size: 11px;
        }

            tbody > tr > td:hover {
                cursor: pointer;
            }

        .useradmin {
            font-size: 11px;
        }

            .useradmin input[type="text"] {
                font-size: 11px;
                max-height: 90%;
            }

        .form-inline {
            margin-bottom: 7px;
        }

        .hidden {
            display: none;
        }
    </style>
    <div class="container-fluid" style="margin-top: 2cm;">
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-md-6">
                                <h6>User</h6>
                            </div>
                            <div class="col-md-5">
                            </div>
                            <div class="col-md-1">
                            </div>
                        </div>
                    </div>
                    <div class="card-block" style="margin-bottom: 15px;">
                        <br />
                        <div class="row">
                            <div class="col-6">
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-1"></div>
                            <div class="col-4">
                                <div class="row">
                                </div>
                                <label class="radio-inline useradmin" style="padding-right: 10px;">
                                    <input type="radio" id="radioWithAD" class="useradmin" name="radad" value="With AD" checked="checked" style="font-size: 10px;">
                                    With AD
                                </label>
                                <label class="radio-inline useradmin">
                                    <input type="radio" id="radioWithoutAD" class="useradmin" name="radad" value="Without AD" style="font-size: 10px;">
                                    Without AD
                                </label>
                                <div id="wAD">
                                    <div class="row" style="margin-bottom: 5px;">
                                        <div class="col-3">
                                            <label for="txtSID" class="useradmin">SID: </label>
                                        </div>
                                        <div class="col-9">
                                            <input readonly="readonly" type="text" class="form-control form-control-sm useradmin" id="txtSID" />
                                        </div>
                                    </div>
                                </div>
                                <div class="row" style="margin-bottom: 5px;">
                                    <div class="col-3">
                                        <label for="txtUsername" class="useradmin">Username: </label>
                                    </div>
                                    <div class="col-9">
                                        <input readonly="readonly" type="text" class="form-control form-control-sm useradmin" id="txtUsername" />
                                    </div>
                                </div>
                                <div class="row" style="margin-bottom: 5px;">
                                    <div class="col-3">
                                        <label for="txtFirstName" class="useradmin">First name: </label>
                                    </div>
                                    <div class="col-9">
                                        <input readonly="readonly" type="text" class="form-control form-control-sm useradmin" id="txtFirstName" />
                                    </div>
                                </div>
                                <div class="row" style="margin-bottom: 5px;">
                                    <div class="col-3">
                                        <label for="txtLastName" class="useradmin">Last name: </label>
                                    </div>
                                    <div class="col-9">
                                        <input readonly="readonly" type="text" class="form-control form-control-sm useradmin" id="txtLastName" />
                                    </div>
                                </div>

                                <div class="row" style="margin-bottom: 5px;">
                                    <div class="col-3">
                                        <label for="txtEmpId" class="useradmin">Employee ID #:</label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" class="form-control form-control-sm useradmin" id="txtEmpId">
                                    </div>
                                </div>

                                <div class="row" id="woAD" style="margin-bottom: 5px;">
                                    <div class="col-3">
                                        <label for="txtPassword" class="useradmin">Password:</label>
                                    </div>
                                    <div class="col-9">
                                        <input type="text" class="form-control form-control-sm useradmin" id="txtPassword">
                                    </div>
                                </div>

                                <div class="row" style="margin-bottom: 5px;">
                                    <div class="col-3">
                                        <label for="cbxUserGroup1" class="useradmin">User Group: </label>
                                    </div>
                                    <div class="col-4">
                                        <select class="form-control form-control-sm useradmin" id="cbxUserGroup1"></select>
                                    </div>
                                    <div class="col-3"></div>
                                    <div class="col-2">
                                        <input type="button" class="btn btn-primary btn-sm" id="btnSaveUser" value="Save" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-1"></div>
                            <div class="col-5" id="wAD2">
                                <div class="row" style="margin-bottom: 5px">

                                    <div class="col-6">
                                        <input type="text" class="form-control form-control-sm" id="txtSearch" placeholder="Search..." />
                                    </div>
                                    <div class="col-2">
                                        <input type="button" class="btn btn-primary btn-sm" id="btnSearchAd" value="Search AD User" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-1"></div>
                        <hr />
                        <div class="row">
                            <div class="col-1"></div>
                            <div class="col-10">
                                <table id="tblEmployee" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                                    <thead class="table-primary">
                                        <tr>
                                            <th>SID</th>
                                            <th>Employee ID</th>
                                            <th>Username</th>
                                            <th>Last Name</th>
                                            <th>First Name</th>
                                            <th>User Group</th>
                                            <th>AD Status</th>
                                            <th>Last Login</th>
                                            <th>Last Logout</th>
                                        </tr>
                                    </thead>
                                </table>
                            </div>
                            <div class="col-1"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="modal fade bd-example-modal-md" id="mdlUser" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-md" role="document">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6>User Management</h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body" style="text-align: center; font-size: 11px">
                    <div class="container-fluid">

                        <div class="form-group row hidden">
                            <div class="col-2">
                                <label for="txtMdlSID">SID: </label>
                            </div>
                            <div class="col-10">
                                <input type="text" id="txtMdlSID" class="form-control form-control-sm" readonly="readonly" />
                            </div>
                        </div>

                        <div class="row" style="margin-bottom: 5px;">
                            <div class="col-3">
                                <label for="empId" class="useradmin">Employee ID #:</label>
                            </div>
                            <div class="col-9">
                                <input type="text" class="form-control form-control-sm useradmin" id="empId">
                            </div>
                        </div>

                        <div class="row" style="margin-bottom: 5px;">
                            <div class="col-3">
                                <label for="txtMdlUsername" class="useradmin">Username: </label>
                            </div>
                            <div class="col-9">
                                <input type="text" class="form-control form-control-sm useradmin" id="txtMdlUsername" />
                            </div>
                        </div>

                        <div class="row" style="margin-bottom: 5px;">
                            <div class="col-3">
                                <label for="txtEmpFirstName" class="useradmin">First name:  </label>
                            </div>
                            <div class="col-9">
                                <input type="text" id="txtEmpFirstName" class="form-control form-control-sm useradmin" />
                            </div>
                        </div>

                        <div class="row" style="margin-bottom: 5px;">
                            <div class="col-3">
                                <label for="txtEmpLastName" class="useradmin">Last name:  </label>
                            </div>
                            <div class="col-9">
                                <input type="text" id="txtEmpLastName" class="form-control form-control-sm useradmin" />
                            </div>
                        </div>

                        <div class="row" style="margin-bottom: 10px;">
                            <div class="col-3">
                                <label for="cbxUserGroup" class="useradmin">User Group: </label>
                            </div>
                            <div class="col-4">
                                <select class="custom-select form-control-sm useradmin" id="cbxUserGroup"></select>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-2">
                                <input type="button" id="btnDelete" value="Delete" class="btn btn-sm btn-outline-danger" />
                            </div>
                            <div class="col-5"></div>
                            <div class="col-5">
                                <input type="button" id="btnResetPassword" value="Reset Password" class="btn btn-sm btn-info" />
                                <input type="button" id="btnSave" value="Save" class="btn btn-sm btn-primary" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- AD USERS MODAL -->
    <div class="modal fade bd-example-modal-md" id="mdlADUser" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-md" role="document">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    AD Users
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body" style="text-align: center; font-size: 11px">
                    <div class="container-fluid">
                        <table id="tblAdUsers" class="table table-sm table-hover table-bordered nowrap" style="width: 100%">
                            <thead class="table-primary nowrap">
                                <tr>
                                    <th>SID</th>
                                    <th>Username</th>
                                    <th>First Name</th>
                                    <th>Last Name</th>
                                    <th>Account Status</th>
                                    <th>PW Exp Date</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>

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

    <script src="/../Scripts/admuser.js"></script>
</asp:Content>