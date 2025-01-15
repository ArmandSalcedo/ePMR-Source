<%@ Page Title="User Group Privilege" Language="vb" AutoEventWireup="false" MasterPageFile="~/Admin.Master" CodeBehind="admModuleSecurity.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.admUserGroup" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">

    <style>
        body {
            font-family: 'Tahoma';
            margin: 0;
            padding: 0;
            color: #333;
            background-color: #fff;
        }

        .form-group {
            margin-bottom: 10px;
        }

        .card-block {
            font-size: 13px;
        }

        .form-control {
            font-size: 13px;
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
    </style>

    <div class="container-fluid" style="margin-top: 2cm; margin-bottom: 1cm;">
        <div class="card">
            <div class="card-header">
                <div class="row">
                    <div class="col-md-6">
                        <h6>Module Security</h6>
                    </div>
                    <div class="col-md-4">
                    </div>
                    <div class="col-md-2">
                        <div id="divCbxUserGroup" style="font-size: 11px;">
                            <label for="cbxUserGroup">User Group: </label>
                            <select class="custom-select form-control-sm" id="cbxUserGroup"></select>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card-block" style="margin-bottom: 5px;">
                <div class="row">
                    <div class="col-6">
                        <table id="tblModules" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                            <thead class="table-primary">
                                <tr>
                                    <th></th>
                                    <th>Module Name</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                    <div class="col-6">
                        <table id="tblUserGroup" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                            <thead class="table-primary">
                                <tr>
                                    <th>User</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                        </table>
                        <hr />
                        <div class="row">
                            <div class="col-9"></div>
                            <div class="col-2">
                                <input type="button" class="btn btn-primary btn-sm" value="Save Changes" id="btnSave" />
                            </div>
                        </div>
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
    <script src="/../Scripts/admmodulesecurity.min.js"></script>
</asp:Content>