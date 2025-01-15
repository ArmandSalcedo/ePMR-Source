<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="Reports.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.Reports" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <style>
        .hidden {
            display: none;
        }

        body {
            font-family: 'Tahoma';
            margin: 0;
            padding: 0;
            color: black;
            background-color: #fff;
        }

        .sec1td {
            font-size: 11px;
            color: black;
            vertical-align: middle;
        }

        input > textarea {
            font-size: 10px;
        }

        .card {
            border-color: #428bca;
            box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.2), 0 10px 20px 0 rgba(0, 0, 0, 0.19);
        }

        .card-header {
            background-color: #428bca;
            box-shadow: 0 10px 15px 0 rgba(0, 0, 0, 0.2), 0 10px 15px 0 rgba(0, 0, 0, 0.19);
            margin-bottom: 10px;
            color: black;
        }

        .nav-link {
            color: black;
        }

            .nav-link:hover {
                color: white;
            }

        thead > tr > th {
            text-align: center;
            font-size: 10px;
        }

        tbody > tr > td {
            font-size: 10px;
        }

            tbody > tr > td > input[type="text"] {
                font-size: 11px;
            }

        input > text:focus {
            color: black;
        }

        .test {
            float: right;
            margin-top: 5cm;
            right: 0px;
            position: fixed !important;
            z-index: 100;
        }

            .test > input {
                font-size: 10px;
                width: 70px;
            }

                .test > input:hover {
                    box-shadow: 0 14px 15px rgba(0,0,0,0.25), 0 5px 5px rgba(0,0,0,0.22);
                    transition: all .3s;
                    transform: translateZ(10px);
                }

            .test > p {
                font-size: 10px;
                text-align: center;
            }

        .addRow {
            text-align: center;
        }

            .addRow:hover {
                cursor: pointer;
            }

        .pmsheader input[type="text"] {
            font-size: 11px;
            max-height: 90%;
            max-width: 100%;
            border: none;
            background-color: transparent;
            color: black;
            margin: 0;
            padding: 0;
        }

        .pmsheader label {
            font-size: 11px;
            max-height: 90%;
            margin: 0;
            padding: 0;
        }

        .nav > li > a {
            padding-top: 3px;
            padding-bottom: 3px;
        }

        .card-header {
            max-height: 40px;
        }

        .btn-circle {
            width: 30px;
            height: 30px;
            text-align: center;
            padding: 6px 0;
            font-size: 12px;
            line-height: 1.428571429;
            border-radius: 15px;
            margin-bottom: 10px;
        }

            .btn-circle:hover {
                -moz-transform: rotate(360deg);
                -webkit-transform: rotate(360deg);
                -o-transform: rotate(360deg);
                transform: rotate(360deg);
            }

            .btn-circle.btn-lg {
                width: 40px;
                height: 40px;
                padding: 8px 13px;
                font-size: 12px;
                line-height: 1.33;
                border-radius: 25px;
            }

            .btn-circle.btn-xl {
                width: 70px;
                height: 70px;
                padding: 10px 16px;
                font-size: 24px;
                line-height: 1.33;
                border-radius: 35px;
            }

        .clickable:hover {
            cursor: pointer;
            width: 90%;
            height: 90%;
        }

        label {
            font-size: 12px;
        }

        .bordered {
            border: solid 2px #333;
            border-radius: 10px;
            box-shadow: 0 10px 10px 0 rgba(0, 0, 0, 0.2), 0 10px 10px 0 rgba(0, 0, 0, 0.19);
        }

        .colored {
            background-color: darkgray;
            border-radius: 10px;
        }

        .colored2 {
            background-color: #428bca;
        }

        .selectedmenu {
            background-color: rgb(12, 97, 33);
        }

        table.table-bordered > thead > tr > th {
            border: 1px #333;
        }

        .btn-color:hover {
            background-color: rgb(12, 97, 33);
        }

        textarea {
            white-space: normal;
            font-size: 10px;
        }

        p {
            margin: 0;
            padding: 0;
        }

        #txtEmployeeComments {
            background: #f8d7d7;
        }

            #txtEmployeeComments:focus {
                background: white;
            }

        #txtManagerComments {
            background: #f8d7d7;
        }

            #txtManagerComments:focus {
                background: #a7a7a7;
            }

        .no-gutter > [class*='col-'] {
            padding-left: 0 !important;
            padding-right: 0 !important;
        }

        input[type="button"]:disabled:hover {
            cursor: not-allowed;
        }

        #menubutton:hover {
            cursor: pointer;
        }

        #optionsbutton:hover {
            cursor: pointer;
        }

        .colpadding-0 {
            padding-right: 0;
            padding-left: 0;
        }

        .rotate {
            -moz-transition: all .3s linear;
            -webkit-transition: all .3s linear;
            transition: all .3s linear;
        }

            .rotate.down {
                -moz-transform: rotate(180deg);
                -webkit-transform: rotate(180deg);
                transform: rotate(180deg);
            }

        .custom-select {
            max-width: 80%;
            height: 10px;
            line-height: 10px;
        }
    </style>

    <div class="container-fluid">
        <div class="row" style="margin-top: 2cm;">
            <div class="col-2">

                <div class="card" style="margin-bottom: 10px;">
                    <div id="menubutton" class="card-header mb-0 pb-0" role="tab">
                        <div class="row mt-0 pt-0">
                            <div class="col-2">
                            </div>
                            <div class="col-4">
                                <label class="h6" style="font-weight: bold;">
                                    REPORTS
                                </label>
                            </div>
                            <div class="col-2"></div>
                            <div class="col-2">
                                <i id="menuicon" class="fa fa-caret-up rotate" aria-hidden="true" style="font-size: 20px;"></i>
                            </div>
                        </div>
                    </div>

                    <div id="collapsiblemenu" aria-expanded="true">
                        <div class="card-body" text-align: center;">
                            <input type="button" id="btnReport1" value="EMPLOYEES INFORMATION REPORT" class="btn btn-color btn-sm btn-primary mt-0" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnReport2" value="GOALS DETAILS REPORT" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnReport3" value="SUMMARY REPORT" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnReport4" value="COMPLETION RATE REPORT" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnReport5" value="EMPLOYEE RECORD" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-10">
                <div id="divReport1" class="pmsheader hidden animated fadeIn" style="margin-top: 1px; margin-bottom: 5px;">
                    <div class="bordered" style="padding: 10px 10px 10px 10px;">
                        <div class="row">
                            <div class="col-8">
                            </div>
                            <div class="col-4">
                                <label>Evaluation Year</label>
                                <select class="custom-select form-control-sm" id="evalYearReport1" style="max-width: 70%"></select>
                                <input type="button" id="generateReport1" class="btn btn-primary btn-sm ml-5" value="Generate" />
                            </div>
                        </div>
                        <hr />
                        <table id="tblReport1" class="table table-md table-hover table-bordered nowrap" style="width: 100%;">
                            <thead class="table-primary" style="text-align: left">
                                <tr>
                                    <th>Evaluation Year</th>
                                    <th>PMR Status</th>
                                    <th>Employee ID</th>
                                    <th>Name</th>
                                    <th>Hire Date</th>
                                    <th>Job Level</th>
                                    <th>Position</th>
                                    <th>Department</th>
                                    <th>Division</th>
                                    <th>Email</th>
                                    <th>ID Line Manager 1</th>
                                    <th>Line Manager</th>
                                    <th>Line Manager Email</th>
                                    <th>ID Line Manager 2</th>
                                    <th>Line Manager 2</th>
                                    <th>Line Manager 2 Email</th>
                                    <th>Goals Rate</th>
                                    <th>Core Values Rate</th>
                                    <th>Leadership Competency Rate</th>
                                    <th>PMR Quantitative Rate</th>
                                    <th>PMR Qualitative Rate</th>
                                    <th>Employee Comments</th>
                                    <th>Manager Comments</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>

                <div id="divReport2" class="pmsheader hidden animated fadeIn" style="margin-top: 1px; margin-bottom: 5px;">
                    <div class="bordered" style="padding: 10px 10px 10px 10px;">
                        <div class="row">
                            <div class="col-8">
                            </div>
                            <div class="col-4">
                                <label>Evaluation Year</label>
                                <select class="custom-select form-control-sm" id="evalYearReport2"></select>
                                <input type="button" id="generateReport2" class="btn btn-primary btn-sm ml-5" value="Generate" />
                            </div>
                        </div>
                        <hr />
                        <table id="tblReport2" class="table table-md table-hover table-bordered nowrap" style="width: 100%;">
                            <thead class="table-primary" style="text-align: left">
                                <tr>
                                    <th>Evaluation Year</th>
                                    <th>Employee ID</th>
                                    <th>PMR Status</th>
                                    <th>Last Name</th>
                                    <th>First Name</th>
                                    <th>Job Level</th>
                                    <th>Position</th>
                                    <th>Department</th>
                                    <th>Division</th>
                                    <th>App Year</th>
                                    <th>Goal Type</th>
                                    <th>Goal Description</th>
                                    <th>Goal Measure</th>
                                    <th>Goal Result</th>
                                    <th>Completion Date</th>
                                    <th>Goal Status</th>
                                    <th>Remarks</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>

                <div id="divReport3" class="pmsheader hidden animated fadeIn" style="margin-top: 1px; margin-bottom: 5px;">
                    <div class="bordered" style="padding: 10px 10px 10px 10px;">
                        <div class="row">
                            <div class="col-8">
                            </div>
                            <div class="col-4">
                                <label>Evaluation Year</label>
                                <select class="custom-select form-control-sm" id="evalYearReport3"></select>
                                <input type="button" id="generateReport3" class="btn btn-primary btn-sm ml-5" value="Generate" />
                            </div>
                        </div>
                        <hr />
                        <table id="tblReport3" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                            <thead class="table-primary" style="text-align: left">
                                <tr>
                                    <th>Evaluation Year</th>
                                    <th>Division</th>
                                    <th>Goal Type</th>
                                    <th>Count</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>

                <div id="divReport4" class="pmsheader hidden animated fadeIn" style="margin-top: 1px; margin-bottom: 5px;">
                    <div class="bordered" style="padding: 10px 10px 10px 10px;">
                        <div class="row">
                            <div class="col-8">
                            </div>
                            <div class="col-4">
                                <label>Evaluation Year</label>
                                <select class="custom-select form-control-sm" id="evalYearReport4"></select>
                                <input type="button" id="generateReport4" class="btn btn-primary btn-sm ml-5" value="Generate" />
                            </div>
                        </div>
                        <hr />
                        <table id="tblReport4" class="table table-sm table-hover table-bordered nowrap" style="width: 100%;">
                            <thead class="table-primary" style="text-align: left">
                                <tr>
                                    <th>Evaluation Year</th>
                                    <th>Division</th>
                                    <th>Saved</th>
                                    <th>Updated</th>
                                    <th>Sent2App1</th>
                                    <th>Sent2App2</th>
                                    <th>Sent2Ratee</th>
                                    <th>Sent2HR</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>


                <div id="divReport5" class="pmsheader hidden animated fadeIn" style="margin-top: 1px; margin-bottom: 5px;">
                     <div class="bordered" style="padding: 10px 10px 10px 10px;">
                        <div class="row">
                            <div class="col-8"></div>
                            <div class="col-4">
                                <label>Evaluation Year</label>
                                     <select class="custom-select form-control-sm" id="hlclstor" name="hlclstor"></select>
                                      <input type="button" id="btnExport" class="btn btn-primary btn-sm ml-5" value="Generate" />
                     

                                <div style="display:none">
                                   <asp:Button ID="btnGenerate" CSSclass="btn btn-success btn-md" runat="server" Text="Button" />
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

    <script src="/../Scripts/Reports.js"></script>
</asp:Content>