<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/Admin.Master" CodeBehind="admModules.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.admModules" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <style>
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
            font-size: 12px;
        }

        .dataTables_wrapper {
            font-size: 12px;
        }

        dataTables tbody tr {
            max-height: 10px;
        }

        tbody > tr > td:hover {
            cursor: pointer;
        }

        #addNewModule:hover {
            cursor: pointer;
        }
    </style>

    <div class="container-fluid" style="margin-top: 2cm;">
        <div class="row">
            <div class="col-1"></div>
            <div class="col-10">
                <div class="card">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-md-6">
                                Modules
                            </div>
                            <div class="col-md-4">
                            </div>
                            <div class="col-md-2">
                                <div id="addNewModule" style="font-size: 11px;">
                                    <i class="fa fa-plus-circle" aria-hidden="true"></i>
                                    Add Module
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-block" style="margin-bottom: 15px;">
                        <div class="container">
                            <table id="tblModules" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                                <thead class="table-primary">
                                    <tr>
                                        <th>Module Name</th>
                                        <th>Description</th>
                                        <th>File Path</th>
                                        <th>Public/Private</th>
                                    </tr>
                                </thead>
                            </table>
                            <div class="row">
                                <div class="col-6"></div>
                                <div class="col-5">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-1"></div>
        </div>
    </div>

    <!-- Add User Group Modal -->
    <div class="modal fade bd-example-modal-md" id="mdlModules" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-md" role="document">
            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6 class="modal-title" id="mdlTitle">Add</h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body" style="text-align: center; font-size: 13px">
                    <div class="container-fluid">
                        <input type="hidden" id="moduleId" />
                        <div class="form-group row">
                            <div class="col-3">
                                <label for="txtModule">Module Name: </label>
                            </div>
                            <div class="col-9">
                                <input type="text" id="txtModule" class="form-control form-control-sm" />
                            </div>
                        </div>
                        <div class="form-group row">
                            <div class="col-3">
                                <label for="txtFilePath">File path:</label>
                            </div>
                            <div class="col-9">
                                <input type="text" id="txtFilePath" class="form-control form-control-sm" />
                            </div>
                        </div>

                        <div class="form-group row">
                            <div class="col-3">
                                <label for="txtModuleDescription">Description:</label>
                            </div>

                            <div class="col-9">
                                <textarea class="form-control form-control-sm sec1td" id="txtModuleDescription" rows="3" style="width: 100%; color: black;"></textarea>
                            </div>
                        </div>

                        <div class="form-group row">
                            <div class="col-3">
                                <label for="chkIsPublic">Public:</label>
                            </div>

                            <div class="col-5">
                                <select class="form-control form-control-sm useradmin" id="cbxIsPublic">
                                    <option value="1">Public</option>
                                    <option value="0">Private</option>
                                </select>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-3">
                                <input type="button" id="btnDeleteModules" value="Delete" class="btn btn-outline-danger btn-sm" style="margin-right: 5px;" />
                            </div>
                            <div class="col-5"></div>
                            <div class="col-4">
                                <input type="button" id="btnSaveModules" value="Save" class="btn btn-primary btn-sm" style="margin-right: 5px;" />
                                <input type="button" id="btnCancel" value="Cancel" class="btn btn-danger btn-sm" />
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
    <script src="/../Scripts/admmodules.js"></script>
</asp:Content>