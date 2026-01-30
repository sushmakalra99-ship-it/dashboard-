import React from "react";
import QuickLink from "../components/QuickLink";
import ActivityPanel from "../components/ActivityPanel";
import Footer from "../components/Footer";

export default function Dashboard() {
  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">Welcome</h5>
            <p className="text-muted">
              The Application Maintenance Support Dashboard serves as a
              centralized, intelligent workspace designed to support
              operational activities across the National Grid project. It
              provides end-to-end visibility into applications, interfaces,
              DR readiness, and operational performance.
            </p>

            <div className="row g-3 mt-3">
              <div className="col-md-6">
                <QuickLink>Quick Link: App Register</QuickLink>
              </div>
              <div className="col-md-6">
                <QuickLink>Quick Link: Heat Map</QuickLink>
              </div>
              <div className="col-md-6">
                <QuickLink>Quick Link: SSL Certificates</QuickLink>
              </div>
              <div className="col-md-6">
                <QuickLink>Quick Link: Chat Bot</QuickLink>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4" id="moduleArea">
          <div className="col-md-6">
            <div id="app-register" className="card p-3 shadow-sm">
              <h6>App Register (Preview)</h6>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <h6>App/Server/DB Master</h6>
            </div>
          </div>
          <div className="col-md-6">
            <div id="heatmap" className="card p-3 shadow-sm">
              <h6>Heat Map</h6>
            </div>
          </div>
          <div className="col-md-6">
            <div id="sid-scm" className="card p-3 shadow-sm">
              <h6>SID-SCM</h6>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <ActivityPanel />
        <div className="card shadow-sm mb-4 p-3">
          <h6>On-Call</h6>
          <p className="text-muted">Week: <strong>Team A</strong></p>
        </div>
      </div>
      <div className="col-12">
        <Footer />
      </div>
    </div>
  );
}
