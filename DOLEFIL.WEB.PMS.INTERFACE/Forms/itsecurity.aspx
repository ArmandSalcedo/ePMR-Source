<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/Admin.Master" CodeBehind="itsecurity.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.itsecurity" %>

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
                                <h6>Activity Logs</h6>
                            </div>
                            <div class="col-md-5">
                            </div>
                            <div class="col-md-1">
                            </div>
                        </div>
                    </div>
                    <div class="card-block" style="margin-bottom: 15px;">
                        <br />
                        <div class="col-1"></div>
                        <div class="row">
                            <div class="col-1"></div>
                            <div class="col-10">
                                <div class="row">
                                    <div class="col-4"></div>
                                    <div class="col-8">
                                        <div class="form-inline">
                                            <label class="mr-2">From: </label>
                                            <input type="text" id="txtDateFrom" placeholder="" class="txtdatepicker form-control form-control-sm" />
                                            <label class="ml-5 mr-2">To: </label>
                                            <input type="text" id="txtDateTo" placeholder="" class="txtdatepicker form-control form-control-sm" />
                                            <input type="button" class="btn btn-primary btn-sm ml-5" id="btnGenerateLogs" value="Generate Logs" />
                                        </div>
                                    </div>
                                </div>
                                <br />

                                <table id="tblLogs" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                                    <thead class="table-primary">
                                        <tr>
                                            <th>Computer</th>
                                            <th>Employee ID</th>
                                            <th>Login Name</th>
                                            <th>Action</th>
                                            <th>Date/Time</th>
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

    <script src="/../Scripts/itsecurity.js"></script>
</asp:Content>