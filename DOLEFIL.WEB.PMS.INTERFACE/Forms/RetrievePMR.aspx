<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="RetrievePMR.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.RetrievePMR" %>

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
            font-size: 11px;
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
                font-size: 11px;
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
            font-size: 11px;
        }

        p {
            margin: 0;
            padding: 0;
        }

        #txtEmployeeComments {
            background: #f8d7d7;
        }

            #txtEmployeeComments:focus {
                background: #a7a7a7;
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

    <div class="container-fluid" style="margin-top: 2cm;">
        <div class="row">
            <div class="col-6">
                <div class="btn-group" role="group" aria-label="Basic example">
                    <input type="button" id="btnEmployeeHeader" value="INFORMATION" class="btn btn-color btn-sm btn-primary mt-0" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                    <input type="button" id="btnSection1" value="SECTION I" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                    <input type="button" id="btnSection2" value="SECTION II " class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                    <input type="button" id="btnSection3" value="SECTION III " class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                    <input type="button" id="btnSection4" value="SECTION IV " class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                </div>
            </div>
            <div class="col-3">
            </div>

            <div class="col-3">
                <div class="form-inline">
                    <input type="text" class="form-control form-control-sm mr-2" id="txtEmployeeId" placeholder="Employee #" />
                    <input type="button" id="btnRetrieve" class="btn btn-color btn-sm btn-primary" value="Retrieve" />
                    <input type="button" id="btnExport" class="btn btn-color btn-sm btn-primary" value="Export" />
                </div>
            </div>
        </div>
        <hr />
        <div id="capture">
            <div class="row">
                <div class="col-12">
                    <div id="pmrHeader" class="pmsheader animated fadeIn" style="margin-top: 1px;">
                        <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                            <div class="colored2">
                                <p style="text-align: justify">
                                    <b>PMR INFORMATION</b>
                                </p>
                            </div>

                            <div class="container" style="margin-top: 5px;">
                                <div class="form-group row" style="margin-bottom: 0px">
                                    <label for="txtPmsStatus" class="col-1 col-form-label form-control-plaintext">PMR Status: </label>
                                    <div class="col-5">
                                        <input class="form-control form-control-plaintext" type="text" id="txtPmsStatus" />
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
                                        <input class="form-control form-control-plaintext" type="text" id="txtEvalYear" style="text-align: left;" />
                                    </div>

                                    <label for="txtEmpId" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Employee ID:</label>
                                    <div class="col-5">
                                        <input class="form-control form-control-plaintext" type="text" id="txtEmpId" />
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="txtLastName" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Last Name:</label>
                                    <div class="col-4">
                                        <input class="form-control form-control-plaintext" type="text" id="txtLastName" />
                                    </div>

                                    <label for="txtEmail" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Email:</label>
                                    <div class="col-5">
                                        <input class="form-control form-control-plaintext" type="text" id="txtEmail" />
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="txtFirstName" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">First Name:</label>
                                    <div class="col-4">
                                        <input class="form-control form-control-plaintext" type="text" id="txtFirstName" />
                                    </div>

                                    <label for="txtJobLevel" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Job Level:</label>
                                    <div class="col-5">
                                        <input class="form-control form-control-plaintext" type="text" id="txtJobLevel" />
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="txtPositionTitle" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Position Title:</label>
                                    <div class="col-4">
                                        <input class="form-control form-control-plaintext" type="text" id="txtPositionTitle" />
                                    </div>

                                    <label for="txtHireDate" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Hire Date:</label>
                                    <div class="col-5">
                                        <input class="form-control form-control-plaintext" type="text" id="txtHireDate" />
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="txtDepartment" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Department:</label>
                                    <div class="col-4">
                                        <input class="form-control form-control-plaintext" type="text" id="txtDepartment" />
                                    </div>

                                    <label class="col-1  form-control-plaintext" style="font-weight: bold;">Line Manager:</label>

                                    <div class="col-3">
                                        <input class="form-control form-control-plaintext" type="text" id="txtNameLineManager1" />
                                    </div>

                                    <div class="col-3 ">
                                        <input class="form-control form-control-plaintext" type="text" id="txtEmailLineManager1" />
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="txtDivision" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Division:</label>
                                    <div class="col-4">
                                        <input class="form-control form-control-plaintext" type="text" id="txtDivision" />
                                    </div>
                                    <label class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">2nd Level Mgr:</label>

                                    <div class="col-3">
                                        <input class="form-control form-control-plaintext" type="text" id="txtNameLineManager2" />
                                    </div>

                                    <div class="col-3 ">
                                        <input class="form-control form-control-plaintext" type="text" id="txtEmailLineManager2" />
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
                                            <input type="text" id="txtReviewDateFrom" value="No date entered" />
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="row">
                                        <div class="col-6">
                                            <label style="font-weight: bold;">Due Date: </label>
                                        </div>
                                        <div class="col-6">
                                            <input type="text" id="txtDueDate" value="No date entered" />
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
                                            <input type="text" id="txtReviewPeriodTo" value="No date entered" />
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
                            Please complete this document prior to your schedule performance and development review with your Line Manager. After the review, both you and your Line Manager will affix your signatures in the space provided below, and signed document will be sent to the Managers Superior for review.
                        <br />
                            <hr />
                            <div class="row">
                                <div class="col-4">
                                    <label id="txtEmployeeNameSentDate">Employee:</label>
                                    <div class="bordered" style="padding: 5px 5px 5px 5px">
                                        <h6>Signature</h6>
                                    </div>
                                    <label id="txtPMRSentDate">Date: </label>
                                </div>
                                <div class="col-4">
                                    <label id="txtApproverNameApproveDate">Immediate Line Manager:</label>
                                    <div class="bordered" style="padding: 5px 5px 5px 5px">
                                        <h6>Signature</h6>
                                    </div>
                                    <label id="txtPMRApp1Date">Date: </label>
                                </div>
                                <div class="col-4">
                                    <label id="txtApprover2NameApproveDate">2nd Level/Line Manager:</label>
                                    <div class="bordered" style="padding: 5px 5px 5px 5px">
                                        <h6>Signature</h6>
                                    </div>
                                    <label id="txtPMRApp2Date">Date: </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="divGoals" class="animated fadeIn" style="margin-bottom: 2cm;">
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

                            <table id="tblSection1" class="table table-bordered" style="width: 100%;">
                                <thead class="table-primary" style="width: 100%;">
                                    <tr>
                                        <th>Goal Type</th>
                                        <th>Goal Description</th>
                                        <th>Performance Measures</th>
                                        <th>Results</th>
                                        <th>Completion Date</th>
                                        <th>% Weight</th>
                                        <th>Self-Rating</th>
                                        <th>Rating</th>
                                        <th>Weighted Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                </tbody>
                            </table>

                            <div class="container form-group row" style="margin-top: 15px;">
                                <div class="col-3" id="divGoalWeight">
                                    <div class="form-group row" style="height: 10px; margin-bottom: 30px;">

                                        <div class="col-12" style="text-align: center;">
                                            <label for="prgCorp" style="font-size: 11px;">
                                                Corporate
                                            </label>
                                            <div class="progress">
                                                <div id="prgCorp" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="form-group row" style="height: 10px; margin-bottom: 30px;">
                                        <div class="col-md-12" style="text-align: center;">
                                            <label for="prgDivDept" style="font-size: 11px;">Dept/Div</label>
                                            <div class="progress">
                                                <div id="prgDivDept" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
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
                                <div class="col-2">
                                    <table id="tblSection1Guide" class="table table-sm table-bordered table-striped" style="width: 100%;">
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
                                            <tr>
                                                <td style="vertical-align: middle;">Corp</td>
                                                <td>
                                                    <label class="lead" id="tdCorpGuide" style="font-size: 11px; vertical-align: middle; text-align: center; padding: 0;">0</label>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="vertical-align: middle;">DivDept</td>
                                                <td>
                                                    <label class="lead" id="tdDivDeptGuide" style="font-size: 11px; vertical-align: middle; text-align: center; padding: 0;">0</label>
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
                                <div class="col-5"></div>
                                <div class="col-3 hidden" id="divSeparator"></div>
                                <div class="col-2">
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
                                                    <label class="lead" id="tdAssigned" style="font-size: 20px; text-align: center;">70</label></td>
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
                        </div>
                    </div>
                    <div id="divCompetencies" class=" animated fadeIn" style="margin-bottom: 1.5cm;">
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
                            <table class="table table-bordered table-sm" style="font-size: 11px">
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
                                            <b>Outstanding</b> – This is the rating which best describes a level of accomplishment which exceeds all expectations (accountabilities, standards and objectives).    It should be given to employees who truly “stands out”, clearly and consistently demonstrates exceptional accomplishments “above and beyond” in all major areas of responsibility.  They have assisted others to achieve and are clearly recognized and valued as role models. They are committed to self-development.
                                        </td>
                                    </tr>

                                    <tr>
                                        <td style="text-align: center; vertical-align: middle;">
                                            <label style="font-size: 15px"><b>4</b></label>
                                        </td>
                                        <td>
                                            <b>Excellent</b> – Consistently exceeds most expectations (accountabilities, standards and objectives). People in this category have exceeded the required overall results. They consistently displayed the competencies for the role and behaved according to Dolefil values. They are clearly willing to assist others to achieve team goals and are respected by the others. They are committed to self-development.
                                        </td>
                                    </tr>

                                    <tr>
                                        <td style="text-align: center; vertical-align: middle;">
                                            <label style="font-size: 15px"><b>3</b></label>
                                        </td>
                                        <td>
                                            <b>Good</b> – Performance is solid, sustained and uniformly high with thorough and on-time results. On the whole have fulfilled most of their accountabilities, standards and objectives. People in this category have fully met the required overall results. They consistently displayed the competencies for the role and behaved according to Dolefil values. They are contributing team members who continue to develop their competencies.
                                        </td>
                                    </tr>

                                    <tr>
                                        <td style="text-align: center; vertical-align: middle;">
                                            <label style="font-size: 15px"><b>2</b></label>
                                        </td>
                                        <td>
                                            <b>Satisfactory</b> – Shown some inconsistency in fulfilling their accountabilities, standards and objectives. People in this category have met most of the required overall results. They have displayed many of the competencies required for the role and behaved according to Dolefil values. They will continue to improve with further development, coaching and/or experience in the role.
                                        </td>
                                    </tr>

                                    <tr>
                                        <td style="text-align: center; vertical-align: middle;">
                                            <label style="font-size: 15px"><b>1</b></label>
                                        </td>
                                        <td>
                                            <b>Needs Improvement</b> – Not fulfilled their accountabilities, standards and objectives. People in this category have not met the required overall results. They have not displayed the competencies required for the role and/or behaved according to Dolefil values. They require coaching for improved performance and need to participate in a closely monitored action plan with their line manager.
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="bordered" style="padding: 5px 5px 5px 5px; font-size: 11px; margin-bottom: 10px;">
                            <div class="colored">
                                <p style="text-align: center"><b>A. Core Values and Core Competencies</b></p>
                            </div>
                        </div>

                        <div class="bordered" style="padding: 5px 5px 5px 5px; font-size: 11px; margin-bottom: 10px;">
                            <table id="tblSection2" class="table table-bordered " style="width: 100%;">
                                <thead class="table-primary" style="width: 100%;">
                                    <tr>
                                        <th>Core Values</th>
                                        <th>Description</th>
                                        <th>Actual Critical Incident</th>
                                        <th>Self Review</th>
                                        <th>Final Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                </tbody>
                            </table>
                            <div class="row">
                                <div class="col-8"></div>
                                <div class="col-4">
                                    <div class="row">
                                        <div class="col-4">
                                            <label>Average Score:</label>
                                        </div>
                                        <div class="col-4">
                                            <input type="text" id="txtaverageCVselfrate" class="form-control" style="width: 70%; margin-left: 65px; font-size: 15px; font-weight: bold; text-align: center;" value="0" />
                                        </div>
                                        <div class="col-4">
                                            <input type="text" id="txtaverageCVfinalrate" class="form-control" style="width: 70%; margin-left: 17px; font-size: 15px; font-weight: bold; text-align: center;" value="0" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="bordered" style="padding: 5px 5px 5px 5px; font-size: 11px; margin-bottom: 10px;">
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
                        </div>
                        <div class="bordered" style="padding: 5px 5px 5px 5px; font-size: 11px; margin-bottom: 10px;">
                            <table id="tblSection22" class="table table-bordered" style="width: 100%;">
                                <thead class="table-primary" style="width: 100%;">
                                    <tr>
                                        <th>Leadership</th>
                                        <th>Description</th>
                                        <th>Actual Critical Incident</th>
                                        <th>Self Review</th>
                                        <th>Final Score</th>
                                    </tr>
                                </thead>
                                <tbody>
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
                                            <input type="text" id="txtAverageLSelfRate" class="form-control" style="width: 70%; margin-left: 70px; font-size: 15px; font-weight: bold; text-align: center;" value="0" />
                                        </div>
                                        <div class="col-4">
                                            <input type="text" id="txtAverageLFinalRate" class="form-control" style="width: 70%; margin-left: 18px; font-size: 15px; font-weight: bold; text-align: center;" value="0" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="divPerformanceSummary" class=" animated fadeIn" style="margin-bottom: 1.5cm;">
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
                                                <td id="tdGoalWeight" style="font-weight: bold; text-align: center;">70</td>
                                                <td id="tdGoalWeightedScore" style="font-weight: bold; text-align: center;"></td>
                                            </tr>
                                            <tr>
                                                <td><b>II. Competencies</b></td>
                                            </tr>
                                            <tr>
                                                <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; A. Core Competencies</td>
                                                <td id="tdCVScore" style="font-weight: bold; text-align: center;">0</td>
                                                <td id="tdCVWeight" style="font-weight: bold; text-align: center;">15</td>
                                                <td id="tdCVWeightedScore" style="font-weight: bold; text-align: center;">0</td>
                                            </tr>
                                            <tr>
                                                <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; B. Leadership Competencies</td>
                                                <td id="tdLScore" style="font-weight: bold; text-align: center;">0</td>
                                                <td id="tdLWeight" style="font-weight: bold; text-align: center;">15</td>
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
                                                <td>EXCELLENT</td>
                                            </tr>
                                            <tr>
                                                <td><b>3</b></td>
                                                <td>GOOD</td>
                                            </tr>
                                            <tr>
                                                <td><b>2</b></td>
                                                <td>SATISFACTORY</td>
                                            </tr>
                                            <tr>
                                                <td><b>1</b></td>
                                                <td>UNSATISFACTORY</td>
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
                                            <input class="form-control form-control-plaintext" id="overallScore" style="width: 80%; text-align: center; font-size: 11px; font-weight: bold;" type="text" />
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="row">
                                        <div class="col-6">
                                            <label>Overall Qualitative Rating:</label>
                                        </div>
                                        <div class="col-6" style="text-align: center;">
                                            <input id="overallQualitativeRating" type="text" value="" class="form-control form-control-plaintext" style="font-size: 11px; font-weight: bold; width: 75%; text-align: center;" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="divIdp" class=" animated fadeIn" style="margin-bottom: 1.5cm;">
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

                            <table id="tblSection4" class="table table-bordered" style="font-size: 12px; width: 100%;">
                                <thead class="table-primary" style="width: 100%;">
                                    <tr>
                                        <th>Performance Expectation</th>
                                        <th>Competency/Functional Responsibility</th>
                                        <th>Developmental Activity</th>
                                        <th>Activity Deadline</th>
                                    </tr>
                                </thead>
                                <tbody class="table-hover table-striped">
                                </tbody>
                            </table>
                        </div>

                        <div class="bordered" style="padding: 7px 7px 7px 7px; margin-bottom: 10px; font-size: 11px;">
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
                                <textarea class="form-control form-control-sm" id="txtManagerComments" placeholder="<Insert comments here>" rows="5" style="font-size: 11px; color: black;"></textarea>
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
                </div>
            </div>
        </div>
    </div>
    <div id="editor"></div>
    <div id="idsdiv"></div>

    <!-- IMAGE MODAL -->
    <div class="modal fade sm-example-modal-lg" id="imageModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-lg" role="document">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6 class="modal-title" id="emailModalTitle"></h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <span>
                        <img src="#" class="imageViewcanvas">
                    </span>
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

    <script src="/../Scripts/CLSecurity.min.js"></script>
    <script src="/../Scripts/RetrievePMR.min.js"></script>
</asp:Content>