<%@ Page Title="Year End Review" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="ClosingYear.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.Section1" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <style>
        .hidden {
            display: none;
        }

        body {
            font-family: 'Tahoma';
            color: black;
            background-color: #fff;
        }

        .sec1td {
            font-size: 11px;
            color: black;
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
            font-size: 11px;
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
            max-height: 100%;
            width: 100%;
            border: none;
            background-color: transparent;
            color: black;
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
        }

        .colored {
            background-color: lightslategray;
            border-radius: 10px;
        }

        .colored2 {
            background-color: #428bca;
        }

            .colored2 p {
                color: #fff;
            }

        .colored p {
            color: #fff;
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
            font-size: 11px;
            white-space: pre-line;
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

        .no-padding {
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

        ::-ms-clear {
            display: none;
        }

        .average-score {
            background: border-box #e9ecef;
            border-style: solid;
            border-width: 2px;
            padding: 0 0 10px 10px;
        }

        #btnList {
            cursor: pointer;
        }

        #navBar {
             -moz-transition: all .3s linear;
             -webkit-transition: all .3s linear;
             transition: all .3s linear;
        }

        .dataTables_scrollHeadInner {
            width: 100% !important;
        }

        div.dataTables_scrollHead table.table-bordered {
             width: 100% !important;
        }
    </style>

    <div class="container-fluid">
        <div class="row" style="margin-top: 2cm;">
            <div id="navBar" class="col-2">

                <div class="card" style="margin-bottom: 10px;">
                    <div id="menubutton" class="card-header mb-0 pb-0" role="tab">
                        <div class="row mt-0 pt-0" style="color: #fff">
                            <div class="col-3">
                            </div>
                            <div class="col-4">
                                <label class="h6" style="font-weight: bold;">
                                    MENU
                                </label>
                            </div>
                            <div class="col-2"></div>
                            <div class="col-2">
                                <i id="menuicon" class="fa fa-caret-up rotate" aria-hidden="true" style="font-size: 20px;"></i>
                            </div>
                        </div>
                    </div>

                    <div id="collapsiblemenu" aria-expanded="true">
                        <div class="card-body" style="text-align: center;">
                            <input type="button" id="btnEmployeeHeader" value="EMPLOYEE INFORMATION" class="btn btn-color btn-sm btn-primary mt-0" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                          
                          <%--    <input type="button" id="btnRecords" value="PMR RECORDS" class="btn btn-color btn-sm btn-primary mt-0" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            --%>
                            <input type="button" id="btnSection1" value="SECTION I - GOALS (Corporate, Division, Individual)" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnSection2" value="SECTION II - VALUES & COMPETENCIES" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnSection3" value="SECTION III - PERFORMANCE SUMMARY" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnSection4" value="SECTION IV - INDIVIDUAL DEVELOPMENT PLAN" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnSection5" value="SECTION V- NEXT PERIOD (YEAR) GOALS" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; white-space: normal;" />
                        </div>
                    </div>
                </div>

                <div class="card" id="options">
                    <div id="optionsbutton" class="card-header mb-0 pb-0" role="tab">
                        <div class="row mt-0 pt-0" style="color: #fff">
                            <div class="col-2"></div>
                            <div class="col-4">
                                <label class="h6" style="font-weight: bold;">OPTIONS</label>
                            </div>
                            <div class="col-3"></div>
                            <div class="col-2">
                                <i id="optionsicon" class="fa fa-caret-up rotate" aria-hidden="true" style="font-size: 20px;"></i>
                            </div>
                        </div>
                    </div>

                    <div id="collapsibleoptions" aria-expanded="true">
                        <div class="card-body" style="text-align: center;">
                            <div id="saveGoals">
                                <input type="button" id="btnSaveGoals" value="SAVE PMR" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToRatee">
                                <input type="button" id="btnSendToRatee" value="SEND TO RATEE" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToLine1">
                                <input type="button" id="btnSendToLine1" value="SEND TO LINE MANAGER 1" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToLine2">
                                <input type="button" id="btnSendToLine2" value="SEND TO LINE MANAGER 2" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToHr">
                                <input type="button" id="btnSendToHr" value="SEND TO HR" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; white-space: normal;" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div id="mainContent" class="col-10">
                <div id="pmrHeader" class="pmsheader hidden animated fadeIn" style="margin-top: 1px;">
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>PMR INFORMATION</b>
                            </p>
                        </div>

                        <div id="statusMessage" class="form-group row hidden" style="margin-bottom: 1px">
                            <div class="col-2"></div>
                            <div class="col">
                                <label id="txtStatusMessage" class="col-6 col-form-label form-control-plaintext"><b>Note: </b>Your PMR has already been sent for review, any changes to the PMR will not take effect.</label>
                            </div>
                        </div>

                        <div class="container" style="margin-top: 5px;">
                            <div class="form-group row" style="margin-bottom: 0px">
                                <label for="txtPmsProgress" class="col-1 ">PMR Progress: </label>
                                <div class="col-5">
                                    <div class="progress" style="margin-top: 2px;">
                                        <div id="txtPmsProgress" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%"></div>
                                    </div>
                                </div>

                                <label for="txtPmsStatus" class="col-1 col-form-label form-control-plaintext">PMR Status: </label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtPmsStatus">
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 5px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>EMPLOYEE INFORMATION</b>
                            </p>
                        </div>
                        <div class="container-fluid">

                            <div class="row">
                                <label for="txtEvalYear" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">EvaluationYear:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEvalYear" style="text-align: left;">
                                </div>

                                <label for="txtEmpId" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Employee ID:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEmpId">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtLastName" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Last Name:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtLastName">
                                </div>

                                <label for="txtEmail" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Email:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEmail">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtFirstName" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">First Name:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtFirstName">
                                </div>

                                <label for="txtJobLevel" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Job Level:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtJobLevel">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtPositionTitle" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Position Title:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtPositionTitle">
                                </div>

                                <label for="txtHireDate" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Hire Date:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtHireDate">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtDepartment" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Department:</label>
                                <div class="col-4">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtDepartment">
                                </div>

                                <label class="col-1  form-control-plaintext" style="font-weight: bold;">Line Manager:</label>

                                <div class="col-3">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtNameLineManager1" />
                                </div>

                                <div class="col-3 ">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtEmailLineManager1" />
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtDivision" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Division:</label>
                                <div class="col-4">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtDivision">
                                </div>
                                <label class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">2nd Level Mgr:</label>

                                <div class="col-3">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtNameLineManager2">
                                </div>

                                <div class="col-3 ">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEmailLineManager2" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <input type="hidden" id="txtIdLineManager1" />
                    <input type="hidden" id="txtAdLineManager1" />
                    <input type="hidden" id="txtIdLineManager2" />
                    <input type="hidden" id="txtAdLineManager2" />
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>REVIEW INFORMATION</b>
                            </p>
                        </div>
                        <div class="row">
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label style="font-weight: bold;">Review Period From: </label>
                                    </div>
                                    <div class="col-6">
                                        <input readonly="readonly" type="text" id="txtReviewDateFrom" value="No date entered" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label style="font-weight: bold;">Due Date: </label>
                                    </div>
                                    <div class="col-6">
                                        <input readonly="readonly" type="text" id="txtDueDate" value="No date entered" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label style="font-weight: bold;">Review Period To: </label>
                                    </div>
                                    <div class="col-6">
                                        <input readonly="readonly" type="text" id="txtReviewPeriodTo" value="No date entered" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>GENERAL INSTRUCTIONS:</b>
                            </p>
                        </div>

                        The Performance Review Form is used to document employee performance during a specified review period.  The purpose of this evaluation is to communicate clearly to the person being reviewed how well he/she is meeting expectations in his/her current position.  This form is composed of five (5) sections, namely:
                        <br />
                        <br />

                        SECTION I. 		Goals (Corporate, Team- Division/Department, Individual)
                        <br />
                        SECTION II.		Competencies
                        <br />
                        SECTION III. 	Performance Summary
                        <br />
                        SECTION IV. 	Individual Development Plan
                        <br />
                        SECTION V.      Next Period (Year) Goals
                        <br />
                        <br />
                        Each section has its own set of instructions on how it should be accomplished.  Please be objective and as fair as possible as the results of this performance review will influence the career of the Employee.  Kindly make sure that all the contents of this Performance Review Form are shown to and discussed with the Employee.  If you feel you need to review the rationale, key principles, guidelines and procedures for accomplishing this Performance Review Form, please consult your Human Resources Division.
                    </div>

                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="row">
                            <div class="col-4">
                                <label id="txtEmployeeNameSentDate">Employee:</label>
                                <div class="bordered">
                                </div>
                                <label id="txtPMRSentDate">Sent Date: </label>
                            </div>
                            <div class="col-4">
                                <label id="txtApproverNameApproveDate">Immediate Line Manager:</label>
                                <div class="bordered">
                                </div>
                                <label id="txtPMRApp1Date">Approve Date: </label>
                            </div>
                            <div class="col-4">
                                <label id="txtApprover2NameApproveDate">2nd Level/Line Manager:</label>
                                <div class="bordered">
                                </div>
                                <label id="txtPMRApp2Date">Approve Date: </label>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="divGoals" class="hidden animated fadeIn" style="margin-bottom: 2cm;">
                    <div class="bordered " style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored">
                            <p style="text-align: center">
                                <b>SECTION I - GOALS (Corporate, Division, Individual)</b>
                            </p>
                        </div>

                        <div id="section1Instruction" style="text-align: justify; font-size: 11px">
                        </div>
                    </div>
                    <div class="bordered" style="margin-bottom: 10px;">

                        <table id="tblSection1" class="table table-bordered table-sm nowrap" style="width: 100%;">
                            <thead class="table-primary">
                                <tr>
                                    <th>Goal Type</th>
                                    <th>Goal Description</th>
                                    <th>Performance Measures 1</th>
                                    <th>Performance Measures 2</th>
                                    <th>Performance Measures 3</th>
                                    <th>Performance Measures 4</th>
                                    <th>Performance Measures 5</th>
                                    <th>Results</th>
                                    <th>Completion Date</th>
                                    <th>% Weight</th>
                                    <th>Self-Rating</th>
                                    <th>Rating</th>
                                    <th>Weighted Score</th>
                                </tr>
                            </thead>
                            <tbody style="font-size: 8px;">
                            </tbody>
                        </table>

                        <div class="row" style="margin-top: 10px;">
                            <div class="col-10"></div>
                            <div class="col-2">
                                <input type="button" id="btndeletegoal" class="btn btn-sm btn-outline-danger" value="Delete Goal" style="font-size: 11px;" />
                                <input type="button" id="btnaddgoal" class="btn btn-sm btn-outline-primary text-right" value="Add Goal" style="font-size: 11px" />
                            </div>
                        </div>

                        <div class="container form-group row" style="margin-top: 15px;">
                            <div class="col-3" id="divGoalWeight">
                                <div class="form-group row" hidden style="height: 10px; margin-bottom: 30px;">

                                    <div class="col-12" style="text-align: center;">
                                        <label for="prgCorp" style="font-size: 11px;">Corporate</label>
                                        <div class="progress">
                                            <div id="prgCorp" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="form-group row" style="height: 10px; margin-bottom: 30px;">
                                    <div class="col-md-12" style="text-align: center;">
                                        <label for="prgDept" style="font-size: 11px;">Dept</label>
                                        <div class="progress">
                                            <div id="prgDept" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                        </div>
                                    </div>
                                </div>
                                 <div class="form-group row" style="height: 10px; margin-bottom: 30px;">
                                     <div class="col-md-12" style="text-align: center;">
                                         <label for="prgDiv" style="font-size: 11px;">Div</label>
                                         <div class="progress">
                                             <div id="prgDiv" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                         </div>
                                     </div>
                                 </div>
                                <div class="form-group row" style="height: 10px; margin-bottom: 30px;">

                                    <div class="col-md-12" style="text-align: center;">
                                        <label for="prgInd" style="font-size: 11px;">Individual</label>
                                        <div class="progress" style="margin-bottom: 10px;">
                                            <div id="prgInd" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-3">
                                <table id="tblSection1Guide" class="table table-sm table-bordered table-striped" style="width: 100%; font-size: 9px;">
                                    <thead>
                                        <tr>
                                            <th>Weight
                                            </th>
                                            <th>Distribution
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody style="text-align: center;">
                                        <tr>
                                        </tr>
                                       <%-- <tr>
                                            <td style="vertical-align: middle;">Corp</td>
                                            <td>
                                                <label class="lead" id="tdCorpGuide" style="font-size: 11px; vertical-align: middle; text-align: center; padding: 0;">0</label>
                                            </td>
                                        </tr>--%>
                                         <tr>
                                             <td style="vertical-align: middle;">Dept</td>
                                             <td>
                                                 <input type="text" id="tdDeptGuide" class="form-control numbers-only" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0"/>
                                                 <%--<label class="lead" id="tdDeptGuide" style="font-size: 11px; vertical-align: middle; text-align: center; padding: 0;">0</label>--%>
                                             </td>
                                         </tr>
                                        <tr>
                                            <td style="vertical-align: middle;">Div</td>
                                            <td>
                                                <input type="text" id="tdDivGuide" class="form-control numbers-only" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0"/>
                                                <%--<label class="lead" id="tdDivGuide" style="font-size: 11px; vertical-align: middle; text-align: center; padding: 0;">0</label>--%>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="vertical-align: middle;">Ind</td>
                                            <td>
                                                <label class="lead" id="tdIndGuide" style="font-size: 11px; vertical-align: middle; text-align: center; padding: 0;">0</label>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="col-3"></div>
                            <div class="col-2 hidden" id="divSeparator"></div>
                            <div class="col-3">
                                <table id="tblSection1TotalScore" class="table table-sm table-bordered table-striped" style="font-size: 11px;">
                                    <tbody class="table-striped" style="text-align: center;">
                                        <tr>
                                            <td style="vertical-align: middle;">Total Weighted Score:</td>
                                            <td>
                                                <label class="lead" id="tdSec1WeighTotal" style="font-size: 20px; text-align: center;">0</label></td>
                                        </tr>
                                        <tr>
                                            <td style="vertical-align: middle;">Assigned(%):</td>
                                            <td>
                                                <label class="lead" id="tdAssigned" style="font-size: 20px; text-align: center;">90</label></td>
                                        </tr>
                                        <tr>
                                            <td style="vertical-align: middle;">Section 1 Score</td>
                                            <td>
                                                <label class="lead" id="tdSection1Score" style="font-size: 20px; text-align: center;">0.00</label></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                          <textarea id="json-result" style="display:none;height:500px;width:350px;"></textarea>
                    </div>
                </div>
          


                <div id="divCompetencies" class="hidden animated fadeIn" style="margin-bottom: 1.5cm;">
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored">
                            <p style="text-align: center">
                                <b>SECTION II - VALUES & COMPETENCIES</b>
                            </p>
                        </div>

                        <div id="section2Instruction" style="text-align: justify; font-size: 11px">
                        </div>
                    </div>

                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <table class="table table-bordered table-sm nowrap" style="font-size: 11px">
                            <thead class="table-primary">
                                <tr>
                                    <th>Rating</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody class="table-hover">
                                <tr>
                                    <td style="text-align: center; vertical-align: middle;">
                                        <label style="font-size: 15px"><b>5</b></label>
                                    </td>
                                    <td>
                                        <b>OUTSTANDING</b> – Exceed all expectations (accountabilities, standards, objectives). It should be given to employees who truly "stands out", clearly and consistently demonstrates exceptional accomplishments above and beyond in all major areas of responsibility. Consistently exceeds all job expectations, goals, and KPIs. Performs exceptionally across all areas. Qualitative Range: 121% and above.
                                    </td>
                                </tr>

                                <tr>
                                    <td style="text-align: center; vertical-align: middle;">
                                        <label style="font-size: 15px"><b>4</b></label>
                                    </td>
                                    <td>
                                        <b>EXCEEDS MOST</b> – Exceeds most job expectations, goals, and KPIs. Performs at a high level in most areas. People in this category have exceeded the required overall results. They consistently displayed the competencies for the role and behaved according to Dolefil values. They are clearly willing to assist other to achieve team goals and are respected by others. Qualitative Range: 110% - 120%.
                                    </td>
                                </tr>

                                <tr>
                                    <td style="text-align: center; vertical-align: middle;">
                                        <label style="font-size: 15px"><b>3</b></label>
                                    </td>
                                    <td>
                                        <b>MEETS ALL</b> – Consistently meets job expectations, goals, and KPIs. Performs satisfactorily across all key areas of responsibility. Performance is solid, sustained and uniformly high with thorough and on-time results. They consistently displayed competencies for the role and behave according to Dolefil values. Qualitative Range: 90% - 109%.
                                    </td>
                                </tr>

                                <tr>
                                    <td style="text-align: center; vertical-align: middle;">
                                        <label style="font-size: 15px"><b>2</b></label>
                                    </td>
                                    <td>
                                        <b>MEETING MOST</b> – Meets most job expectations, goals and KPIs, but falls short in few areas. Shows some inconsistency in fulfulling their accountabilities, standards and objectives. People in this category have met most of the required overall results. Qualitative Range: 80% - 89%.
                                    </td>
                                </tr>

                                <tr>
                                    <td style="text-align: center; vertical-align: middle;">
                                        <label style="font-size: 15px"><b>1</b></label>
                                    </td>
                                    <td>
                                        <b>NEEDS IMPROVEMENT</b> – Fails to meet the majority of job expectations, goals, and KPIs. Requires significant improvement in multiple areas. People in this category have not met the overall results. They have not displayed competencies required for the role and/or behaved according to Dolefil values. Qualitative Range: 79% & Below.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="bordered" style="padding: 5px 5px 5px 5px; font-size: 11px; margin-bottom: 10px">
                        <div class="colored">
                            <p style="text-align: center">
                                <b>A. Core Values and Core Competencies
                                </b>
                            </p>
                        </div>
                        <table id="tblSection2" class="table table-sm table-bordered nowrap" style="height: 100%; width: 100%;">

                            <thead class="table-primary">
                                <tr>
                                    <th>Core Values</th>
                                    <th>Description</th>
                                    <th>Actual Critical Incident</th>
                                    <th>Expected Demonstrated Critical Elements</th>
                                    <th>Self Review</th>
                                    <th>Final Score</th>
                                </tr>
                            </thead>
                            <tbody class="table-hover table-striped">
                            </tbody>
                        </table>
                        <br />
                        <div class="row">
                            <div class="col-8"></div>
                            <div class="col-4">
                                <div class="row">
                                    <div class="col-4">
                                        <label>Average Score:</label>
                                    </div>
                                    <div class="col-4">
                                        <input type="text" id="txtaverageCVselfrate" class="form-control" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0" readonly="readonly" />
                                    </div>
                                    <div class="col-4">
                                        <input type="text" id="txtaverageCVfinalrate" class="form-control" style="width: 70%; margin-left: -10px; font-size: 15px; font-weight: bold; text-align: center;" value="0" readonly="readonly" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="bordered" style="padding: 5px 5px 5px 5px; font-size: 11px;">
                       <table class="table table-bordered table-sm nowrap" style="font-size: 11px">
                            <thead class="table-primary">
                                <tr>
                                    <th>Specific Actual Demonstrated Actions</th>
                                </tr>
                            </thead>
                            <tbody class="table-hover">
                                <tr>
                                    <td>
                                        <textarea class="form-control form-control-sm" id="txtSpecifiedAction" placeholder="&lt;Insert actions here&gt;" rows="5" style="font-size: 11px; color: black;" autocomplete="off"></textarea>
                                    </td>
                                </tr>       
                            </tbody>
                        </table>
                    </div>

                    <%--<div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored" style="font-size: 11px;">
                            <p style="text-align: center">
                                <b>B. Leadership Competencies</b>
                            </p>
                        </div>
                        <br />

                        <p style="text-align: justify; font-size: 11px;">
                            Employees in a leadership position are defined as employees who manage and review other employees. Individual Contributors may be evaluated on leadership competencies for feedback or development based on specific circumstances. These ratings should not adversely affect their over-all rating as long as they remain in the Individual Contributor role. If an Individual Contributor is performing a leadership competency well enough though it is not a functional responsibility, it should be taken into consideration when determining their over-all rating.
                            If the leadership competency does not apply to the employee, please put zero "0".
                        </p>
                        <table id="tblSection22" class="table table-sm table-bordered nowrap" style="font-size: 12px; height: 100%">
                            <thead class="table-primary">
                                <tr>
                                    <th>Leadership</th>
                                    <th>Description</th>
                                    <th>Actual Critical Incident</th>
                                    <th>Self Review</th>
                                    <th>Final Score</th>
                                </tr>
                            </thead>
                            <tbody class="table-hover table-striped">
                            </tbody>
                        </table>
                        <br />

                        <div class="row">
                            <div class="col-8"></div>
                            <div class="col-4">

                                <div class="row">
                                    <div class="col-4">
                                        <label>Average Score:</label>
                                    </div>
                                    <div class="col-4">
                                        <input type="text" id="txtAverageLSelfRate" class="form-control" style="width: 70%; margin-left: 15px; font-size: 15px; font-weight: bold; text-align: center;" value="0" readonly="readonly" />
                                    </div>
                                    <div class="col-4">
                                        <input type="text" id="txtAverageLFinalRate" class="form-control" style="width: 70%; margin-left: -18px; font-size: 15px; font-weight: bold; text-align: center;" value="0" readonly="readonly" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>--%>
                </div>

                <div id="divIdp" class="hidden animated fadeIn" style="margin-bottom: 1.5cm;">
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored">
                            <p style="text-align: center">
                                <b>SECTION IV - INDIVIDUAL DEVELOPMENT PLAN</b>
                            </p>
                        </div>

                        <div id="section4Instruction" style="text-align: justify; font-size: 11px">
                        </div>
                    </div>

                    <div class="bordered" style="margin-bottom: 15px;">

                        <table id="tblSection4" class="table table-sm table-bordered nowrap" style="font-size: 12px; width: 100%;">
                            <thead class="table-primary">
                                <tr>
                                    <th>Performance Expectation</th>
                                    <th>Competency/Functional Responsibility</th>
                                    <th>Developmental Activity</th>
                                    <th>Activity Details</th>
                                    <th>Status</th>
                                    <th>Remarks</th>
                                </tr>
                            </thead>
                            <tbody class="table-hover table-striped">
                            </tbody>
                        </table>
                        <div class="row" style="margin-top: 10px; margin-bottom: 10px;">
                            <div class="col-10"></div>
                            <div class="col-2">
                                <input type="button" id="btndeleteidp" class="btn btn-sm btn-outline-danger" value="Delete IDP" style="font-size: 11px;" />
                                <input type="button" id="btnaddidp" class="btn btn-sm btn-outline-primary" value="Add IDP" style="font-size: 11px" />
                            </div>
                        </div>
                    </div>

                    <div id="divComments" class="bordered" style="padding: 7px 7px 7px 7px; margin-bottom: 10px; font-size: 11px;">
                        <div class="form-group" style="margin-bottom: 0px;">
                            <label><b>Employee comments:</b></label>

                            <textarea class="form-control form-control-sm" id="txtEmployeeComments" placeholder="<Insert comments here>" rows="5" style="font-size: 11px; color: black;"></textarea>
                        </div>
                        <p style="text-align: justify; font-size: 10px;">
                            This evaluation has been discussed with me by my Immediate Superior. I understand its contents and the performance expected of me if I am to continue to progress at Dolefil.
                        </p>

                        <br />
                        <div class="row" style="margin-bottom: 0px;">
                            <div class="col-2">
                                <label><b>Employee: </b></label>
                            </div>
                            <div class="col-3">
                                <label id="txtEmployeeName"></label>
                            </div>
                        </div>

                        <div class="row" style="margin-top: 0px;">
                            <div class="col-2">
                            </div>
                            <div class="col-3">
                                <p style="text-align: justify; font-size: 9px">
                                    Signature Over Name
                                </p>
                            </div>
                        </div>
                        <br />
                        <hr />
                        <div class="form-group" style="margin-bottom: 0px;">
                            <label><b>Line Manager Comments:</b></label>
                            <textarea readonly="readonly" class="form-control form-control-sm" id="txtManagerComments" placeholder="<Insert comments here>" rows="5" style="font-size: 11px; color: black;"></textarea>
                        </div>
                        <p style="text-align: justify; font-size: 10px;">
                            I have discussed this evaluation with the Employee and have explained the performance expected in order for him/her to continue to progress at Dolefil.
                        </p>

                        <br />
                        <div class="row">
                            <div class="col-2">
                                <label><b>Line Manager: </b></label>
                            </div>
                            <div class="col-3">
                                <label id="txtLineManager1Name"></label>
                            </div>
                        </div>
                        <div class="row" style="margin-top: 0px;">
                            <div class="col-2">
                            </div>
                            <div class="col-3">

                                <p style="text-align: justify; font-size: 9px">Signature Over Name</p>
                            </div>
                        </div>

                        <hr />
                        <div class="row">
                            <div class="col-2">
                                <label><b>Reviewed By: </b></label>
                            </div>
                            <div class="col-3">
                                <label id="txtLineManager2Name"></label>
                            </div>
                        </div>
                        <div class="row" style="margin-top: 0px;">
                            <div class="col-2">
                            </div>
                            <div class="col-3">
                                <p style="text-align: justify; font-size: 9px">2nd Level Manager</p>
                                <p style="text-align: justify; font-size: 9px">
                                    Signature Over Name
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="divPerformanceSummary" class="hidden animated fadeIn" style="margin-bottom: 1.5cm;">
                    <div class="bordered " style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored">
                            <p style="text-align: center">
                                <b>SECTION III - PERFORMANCE SUMMARY</b>
                            </p>
                        </div>
                        <div id="section3Instruction" style="text-align: justify; font-size: 11px">
                        </div>
                    </div>
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="row">
                            <div class="col-6">
                                <table id="tblSection3" class="table table-sm table-bordered table-hover" style="text-align: left">
                                    <thead class="table-primary">
                                        <tr>
                                            <th>Sections</th>
                                            <th>Score</th>
                                            <th>Weight %</th>
                                            <th>Weighted Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><b>I. Goals</b></td>
                                            <td id="tdGoalScore" style="font-weight: bold; text-align: center;"></td>
                                            <td id="tdGoalWeight" style="font-weight: bold; text-align: center;">90</td>
                                            <td id="tdGoalWeightedScore" style="font-weight: bold; text-align: center;"></td>
                                        </tr>
                                        <tr>
                                            <td><b>II. Competencies</b></td>
                                        </tr>
                                        <tr>
                                            <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; A. Core Competencies</td>
                                            <td id="tdCVScore" style="font-weight: bold; text-align: center;">0</td>
                                            <td id="tdCVWeight" style="font-weight: bold; text-align: center;">5</td>
                                            <td id="tdCVWeightedScore" style="font-weight: bold; text-align: center;">0</td>
                                        </tr>
                                        <tr>
                                            <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; B. Leadership Competencies</td>
                                            <td id="tdLScore" style="font-weight: bold; text-align: center;">0</td>
                                            <td id="tdLWeight" style="font-weight: bold; text-align: center;">5</td>
                                            <td id="tdLWeightedScore" style="font-weight: bold; text-align: center;">0</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div class="col-6">
                                <table id="tblSection33" class="table table-sm  table-hover" style="text-align: center">
                                    <thead class="table-primary">
                                        <tr>
                                            <th>Overall Score</th>
                                            <th>Qualitative Rating</th>
                                        </tr>
                                    </thead>
                                    <tbody class="table-hover table-striped">
                                        <tr>
                                            <td><b>5</b></td>
                                            <td>OUTSTANDING</td>
                                        </tr>
                                        <tr>
                                            <td><b>4</b></td>
                                            <td>EXCEEDS MOST</td>
                                        </tr>
                                        <tr>
                                            <td><b>3</b></td>
                                            <td>MEETS ALL</td>
                                        </tr>
                                        <tr>
                                            <td><b>2</b></td>
                                            <td>MEETING MOST</td>
                                        </tr>
                                        <tr>
                                            <td><b>1</b></td>
                                            <td>NEEDS IMPROVEMENT</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label style="font-size: 12px;">Overall Score:</label>
                                    </div>
                                    <div class="col-3"></div>
                                    <div class="col-3">
                                        <input class="form-control form-control-plaintext" id="overallScore" style="width: 80%; text-align: center; font-size: 11px; font-weight: bold;" type="text" readonly="readonly">
                                    </div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label>Overall Qualitative Rating:</label>
                                    </div>
                                    <div class="col-6" style="text-align: center;">
                                        <input id="overallQualitativeRating" type="text" value="" class="form-control form-control-plaintext" readonly="readonly" style="font-size: 11px; font-weight: bold; width: 75%; text-align: center;" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Email modal -->
    <div class="modal fade sm-example-modal-lg" id="emailModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-lg" role="document">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6 class="modal-title" id="emailModalTitle"></h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="container pmsheader">
                        <div class="hidden">
                            <div class="form-group row" style="margin-bottom: 5px">
                                <label for="SendTo" class="col-2 col-form-label form-control-plaintext">Employee: </label>
                                <div class="col-5">
                                    <input type="text" id="empName" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                                <div class="col-5">
                                    <input type="text" id="empEmail" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                            </div>
                            <div id="currentApprover" class="form-group row" style="margin-bottom: 10px">
                                <label for="SendTo" class="col-2 col-form-label form-control-plaintext">Current Approver: </label>
                                <div class="col-5">
                                    <input type="hidden" id="approverId" />
                                    <input type="text" id="approverName" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                                <div class="col-5">
                                    <input type="text" id="approverEmail" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                            </div>

                            <div id="nextApprover" class="form-group row" style="margin-bottom: 10px">
                                <label for="SendTo" class="col-2 col-form-label form-control-plaintext">Next Approver: </label>
                                <div class="col-5">
                                    <input type="hidden" id="nextApproverId" />
                                    <input type="text" id="nextApproverName" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>  
                                <div class="col-5">
                                    <input type="text" id="nextApproverEmail" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                            </div>
                        </div>
                        <label for="approverRemarks" class="col-form-label form-control-plaintext sec1td">Remarks: </label>
                        <div class="form-group row" style="margin-bottom: 10px;">
                            <div class="col-11">
                                <textarea id="approverRemarks" class="form-control form-control-sm sec1td" rows="5"></textarea>
                            </div>
                            <div class="col-1"></div>
                        </div>

                        <div class="row">
                            <div class="col-8"></div>
                            <div class="col-4">
                                <div class="form-group">
                                    <br />
                                    <input type="button" id="btnSendEmail" class="btn btn-primary btn-sm" value="Send" />
                                    <input type="button" id="btnCancelEmail" class="btn btn-danger btn-sm" value="Cancel" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Instruction modal -->
    <div class="modal fade sm-example-modal-lg" id="instructionModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static" style="max-height: 700px;">
        <div class="modal-dialog modal-lg" role="document">
            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6 class="modal-title">Instructions</h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="container-fluid">
                        <p id="txtInstructions" class="lead" style="font-size: 10px;">
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="modal fade" id="modalViewEmployee" tabindex="-1" role="dialog" aria-labelledby="modalViewEmployeeLabel" aria-hidden="true">
	    <div class="modal-dialog modal-lg">
		    <div class="modal-content">
			    <div class="modal-header">
				    <h5 class="modal-title" id="modalViewEmployeeLabel">Edit Employee Performance Measure</h5>
				    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
					    <span aria-hidden="true">&times;</span>
				    </button>
			    </div>
			    <div class="modal-body">
                    <%--<div class="bordered" style="margin-bottom: 10px; padding: 1em;">--%>
				        <table id="tblViewEmployee" class="table table-sm table-bordered nowrap" style="font-size: 12px; width: 100%;">
                            <thead class="table-primary">
                            <tr>
                                <th>Performance Measure 1</th>
                                <th>Performance Measure 2</th>
                                <th>Performance Measure 3</th>
                                <th>Performance Measure 4</th>
                                <th>Performance Measure 5</th>
                            </tr>
                            </thead>
                            <tbody class="table-hover table-striped">                 
                            </tbody>
                        </table>
                        <div class="form-group row">
                            <div class="col">
                                <textarea class="form-control form-control-sm sec1td" id="GoalMeasure1" style="height: 10em;"></textarea>
                            </div>
                            <div class="col">
                                <textarea class="form-control form-control-sm sec1td" id="GoalMeasure2" style="height: 10em;"></textarea>
                            </div>
                            <div class="col">
                                <textarea class="form-control form-control-sm sec1td" id="GoalMeasure3" style="height: 10em;"></textarea>
                            </div>
                            <div class="col">
                                <textarea class="form-control form-control-sm sec1td" id="GoalMeasure4" style="height: 10em;"></textarea>
                            </div>
                            <div class="col">
                                <textarea class="form-control form-control-sm sec1td" id="GoalMeasure5" style="height: 10em;"></textarea>
                            </div>
                        </div>
                    <%--</div>--%>
			    </div>
			    <div class="modal-footer">
				    <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				    <button id="btnSaveMeasure" type="button" class="btn btn-primary" ><i class="fa fa-save" aria-hidden="true"></i> Save</button>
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
        .custom-css-class {
            height: 16px; /* Set your desired height here */
            resize: none;
        }
        .textarea-custom-css-class{
            height: 200px; /* Set your desired height here */
        }

        @media (min-width: 992px) {
        .modal-lg {
            max-width: none;
            padding: 2em;
        }

        .modal-header {
            background-color: #4f8ccc;
            color: #ffff;
        }
}
    </style>
    <div id="loadingDiv">
        <img src="/../Images/Double%20Ring.gif" class="plus" />
    </div>
    <!-- Loading modal -->

    <!-- My Script -->

    <script src="/../Scripts/main.js?v=<%=ConfigurationManager.AppSettings("VersionNumber")%>"></script>

</asp:Content>