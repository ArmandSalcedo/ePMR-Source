<%@ Page Title="PMR Control" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="PMRControl.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.PMRControl" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <div>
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
                font-size: 13px;
            }

            tbody > tr > td {
                font-size: 12px;
            }

            #ChangeHREmail:hover {
                cursor: pointer;
            }

            .bordered {
                border: solid 2px #333;
                border-radius: 10px;
                box-shadow: 0 10px 10px 0 rgba(0, 0, 0, 0.2), 0 10px 10px 0 rgba(0, 0, 0, 0.19);
            }
        </style>

        <div class="container-fluid" style="margin-top: 2cm;">
            <div class="row">
                <div class="col-1"></div>
                <div class="col-10">
                    <div class="card">
                        <div class="card-header">
                            <div class="row">
                                <div class="col-10">
                                    <h6>PMR Control</h6>
                                </div>

                                <div class="col-md-2">
                                    <div id="ChangeHREmail" style="font-size: 11px;">
                                        <i class="fa fa-pencil-square-o" aria-hidden="true"></i>
                                        Change HR Email
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="card-block" style="margin-bottom: 10px;">
                            <div class="container" style="font-size: 12px; text-align: center;">
                                <br />
                                <h6 id="currentStatus"></h6>
                                <br />

                                <div class="row mb-2 mt-2">
                                    <div class="col-2"></div>
                                    <div class="col-2">
                                        <label>Evaluation Year</label>
                                    </div>
                                    <div class="col-2">
                                        <label>Review Period From</label>
                                    </div>
                                    <div class="col-2">
                                        <label>Review Period To</label>
                                    </div>
                                    <div class="col-2">
                                        <label>Due Date</label>
                                    </div>

                                    <div class="col-2">
                                        <input type="button" id="btnClosePMR" class="btn btn-sm btn-outline-danger" value="Close PMR" />
                                    </div>
                                </div>
                                <hr class="mb-1 mt-1" />
                                <div class="row mb-2 mt-2">
                                    <div class="col-2">
                                        <label>Year End: </label>
                                    </div>
                                    <div class="col-2">
                                        <select class="custom-select form-control form-control-sm" id="txtEvalYearCY"></select>
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtCYReviewPeriodFrom" placeholder="Review Period From" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtCYReviewPeriodTo" placeholder="Review Period To" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtCYDueDate" placeholder="Due Date" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-1">
                                        <input type="button" class="btn btn-outline-success btn-sm" id="btnOpenClosingYear" value="Open Year End" />
                                    </div>
                                </div>
                                <hr class="mb-1 mt-1" />
                                <div class="row mb-2 mt-2">
                                    <div class="col-2">
                                        <label>Mid Year: </label>
                                    </div>
                                    <div class="col-2">
                                        <select class="custom-select form-control form-control-sm" id="txtEvalYearMY"></select>
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtMYReviewPeriodFrom" placeholder="Review Period From" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtMYReviewPeriodTo" placeholder="Review Period To" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtMYDueDate" placeholder="Due Date" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-1">
                                        <div class="btn-group">
                                            <input type="button" class="btn btn-outline-success btn-sm" id="btnOpenMidYear" value="Open Mid Year" />
                                        </div>
                                    </div>
                                </div>
                                <hr class="mb-1 mt-1" />
                                <div class="row mb-2 mt-2">
                                    <div class="col-2">
                                        <label>New Year: </label>
                                    </div>
                                    <div class="col-2">
                                        <select class="custom-select form-control form-control-sm" id="txtEvalYearNY"></select>
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtNYReviewPeriodFrom" placeholder="Review Period From" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtNYReviewPeriodTo" placeholder="Review Period To" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-2">
                                        <input type="text" id="txtNYDueDate" placeholder="Due Date" class="txtdatepicker form-control form-control-sm" />
                                    </div>
                                    <div class="col-1">
                                        <div class="btn-group">
                                            <input type="button" class="btn btn-outline-success btn-sm" id="btnOpenNewYear" value="Open New Year" />
                                        </div>
                                    </div>
                                </div>
                                <hr class="mb-0 mt-0" />
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-1"></div>
            </div>
            <div class="row">
                <div class="col-1"></div>
                <div class="col-10">
                    <div class="bordered mt-3 p-3">
                        <table id="tblPMRStatus" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                            <thead class="table-primary">
                                <tr>
                                    <th>Evaluation Year</th>
                                    <th>Status</th>
                                    <th>Recently Closed</th>
                                    <th>Review Date From</th>
                                    <th>Review Date To</th>
                                    <th>Due Date</th>
                                    <th></th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>
                <div class="col-1"></div>
            </div>
        </div>

        <div class="modal fade bd-example-modal-md" id="mdlChangeHREmail" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
            <div class="modal-dialog modal-md" role="document">

                <div class="modal-content">
                    <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                        <p class="modal-title" id="">Change HR Email</p>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-12">
                                <div class="row" style="margin-bottom: 10px;">
                                    <div class="col-3">
                                        <label style="font-size: 11px;">HR Email 1</label>
                                    </div>
                                    <div class="col-8">
                                        <input type="text" id="txtHR1Email" class="form-control form-control-sm" style="font-size: 11px; color: black;" />
                                    </div>
                                </div>

                                <div class="row" style="margin-bottom: 10px">
                                    <div class="col-3">
                                        <label style="font-size: 11px;">HR Email 2</label>
                                    </div>
                                    <div class="col-8">
                                        <input type="text" id="txtHR2Email" class="form-control form-control-sm" style="font-size: 11px; color: black;" />
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-8">
                                    </div>
                                    <div class="col-2">
                                        <input type="button" class="btn btn-primary btn-sm" id="btnSaveNewEmails" value="Save Changes" />
                                    </div>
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
    </div>
    <script src="/../Scripts/pmrcontrol.js"></script>
</asp:Content>