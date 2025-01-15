<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="CompetencyModules.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.CompetencyModules" %>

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

        body {
            font: tahoma;
            margin: 0;
            padding: 0;
            color: #333;
            background-color: #fff;
            font-size: 11px;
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

        #addNewCompetency:hover {
            cursor: pointer;
        }
    </style>
    <div class="container-fluid" style="margin-top: 2cm;">
        <div class="card">
            <div class="card-header">
                <div class="row">
                    <div class="col-md-6">
                        <h6>Competency Maintenance</h6>
                    </div>
                    <div class="col-md-5">
                    </div>
                    <div class="col-md-1">
                        <div id="addNewCompetency" style="font-size: 11px;">
                            <i class="fa fa-plus-circle" aria-hidden="true"></i>
                            Add Competency
                        </div>
                    </div>
                </div>
            </div>
            <div class="card-block" style="margin-bottom: 15px;">
                <br />
                <table id="tblCompetencies" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                    <thead class="table-primary">
                        <tr>
                            <th>Type</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th></th>
                        </tr>
                    </thead>
                </table>
            </div>
        </div>
    </div>

    <div class="modal fade bd-example-modal-md" id="mdlCompetency" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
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
                        <input type="hidden" id="competencyId" />

                        <div class="row" style="margin-bottom: 5px;">
                            <div class="col-3">
                                <label for="txtCompetencyName">Title: </label>
                            </div>
                            <div class="col-9">
                                <input type="text" id="txtCompetencyName" class="form-control form-control-sm" />
                            </div>
                        </div>

                        <div class="row" style="margin-bottom: 5px;">
                            <div class="col-3">
                                <label for="txtCompetencyDesc">Description:</label>
                            </div>

                            <div class="col-9">
                                <textarea class="form-control form-control-sm sec1td" id="txtCompetencyDesc" rows="3" style="width: 100%; color: black;"></textarea>
                            </div>
                        </div>

                        <div class="row" style="margin-bottom: 5px;">
                            <div class="col-3">
                                <label for="cbxCompetencyType" style="padding-right: 22px; margin-bottom: 5px;">Type: </label>
                            </div>
                            <div class="col-4">
                                <select class="custom-select form-control form-control-sm" id="cbxCompetencyType">
                                    <option value="CV">Core Value</option>
                                    <option value="L">Leadership</option>
                                </select>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-2">
                                <input type="button" id="btnDeleteRecord" class="btn btn-sm btn-outline-danger" value="Delete" />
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

    <script src="/../Scripts/CompetencyModules.min.js"></script>
</asp:Content>