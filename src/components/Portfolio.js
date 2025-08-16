import React from "react";
import appIcon from "../assets/app_icon.png";
import todoIcon from "../assets/to_do_list.png";
import clickerIcon from "../assets/clicker.png";

export default function Portfolio({ bgColor, changeBackground, resetBackground }) {
  return (
    <section id="portfolio" className="py-5" style={{ backgroundColor: bgColor }}>
      <div className="container">
        <h1
          className="text-center mb-4 fw-bold"
          onClick={resetBackground}
          style={{ cursor: "pointer" }}
        >
          My Projects
        </h1>
        <div className="row g-4">
          {/* Project 1 */}
          <div className="col-md-4">
            <div className="card h-100 shadow portfolio-item">
              <img
                src={appIcon}
                className="card-img-top rounded img-fluid project-image"
                alt="Project 1"
              />
              <div className="card-body">
                <h5 className="card-title" onClick={changeBackground} style={{ cursor: "pointer" }}>
                  TicTacToe Mobile
                </h5>
                <p className="card-text">My First Mobile Application.</p>
                <button
                  className="btn btn-outline-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#project1Modal"
                >
                  More Details
                </button>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-md-4">
            <div className="card h-100 shadow portfolio-item">
              <img
                src={todoIcon}
                className="card-img-top rounded img-fluid project-image"
                alt="Project 2"
              />
              <div className="card-body">
                <h5 className="card-title" onClick={changeBackground} style={{ cursor: "pointer" }}>
                  To-do List
                </h5>
                <p className="card-text">Console-based C++ To-Do List manager.</p>
                <button
                  className="btn btn-outline-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#project2Modal"
                >
                  More Details
                </button>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="col-md-4">
            <div className="card h-100 shadow portfolio-item">
              <img
                src={clickerIcon}
                className="card-img-top rounded img-fluid project-image"
                alt="Project 3"
              />
              <div className="card-body">
                <h5 className="card-title" onClick={changeBackground} style={{ cursor: "pointer" }}>
                  Macro AutoClicker
                </h5>
                <p className="card-text">Mimics mouse clicks using C++.</p>
                <button
                  className="btn btn-outline-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#project3Modal"
                >
                  More Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <div className="modal fade" id="project1Modal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">TicTacToe Mobile</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>
                My very first vibe coded mobile application using Flutter, Dart, and Android SDK.
              </p>
              <p>
                Developed a polished Tic Tac Toe application, transforming it from a pure C++ console-based program into a modern Flutter and Dart implementation.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="project2Modal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">To-Do List</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>
                Created to test my skills after learning OOP in programming.
              </p>
              <p>
                Developed a console-based To-Do List with CRUD functionality and OOP-driven architecture.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="project3Modal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Macro AutoClicker</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>
                Inspired by idle games, I made a custom auto clicker in C++.
              </p>
              <p>
                Automates in-game clicks with a toggle for on/off control during gameplay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
