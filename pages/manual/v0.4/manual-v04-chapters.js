/* Replace these examples with your real v0.4 documentation. */
const chapters = [
  {
    group: "Program",
    id: "program-overview",
    title: "Program overview",
    edit_date: "05.12.2026",
    body: `
      <p>
        Welcome to the Daedalus user manual. 
        Daedalus is a program for designing and editing airfoils and wings. 
        This manual will guide you through the main features and help you get started with your projects.
        The program was designed so as to:
      </p>
      <ul>
        <li>Design and modify airfoils with intuitive tools.</li>
        <li>Parameterize the geometry and provide good foundation for geometry optimization.</li>
        <li>Create high quality and fine detail geometries.</li>
        <li>Import/export airfoil files in various formats.</li>
      </ul>
      <img src="v0.4/assets/Daedalus/STEP_export.jpg" alt="Wing Workbench" style="width: 100%;"/>

      <h2>Daedalus</h2>
      <p>Daedalus consists of two modules: <strong>2D airfoil designer</strong> and <strong>3D wing designer</strong>.
        Each module is equipped with common and dedicated widgets which store the functions to be executed on the geometrical models and program itself.
        The information is shared between modules. 
        It ensures that airfoils created in Airfoil Designer can be used to create wings. 
        If any new airfoil is created inside 3D module, it is possible to refine it in Airfoil Designer.
        Use buttons below to learn more about specific modules:
      </p>
      <div class="wrap">
        <div class="feature-grid actions" data-columns="2">
          <a class="btn" href="#manual/airfoil-overview" style="display: block; padding: 16px;">
            <small>MODULES // 01</small>
            <div style="display: flex; justify-content: space-evenly;">
              <div style="align-content: center; padding: 8px;">
                <img src="v0.4/assets/IconPack/Classic/AirfoilIcon.svg" height="96px">
              </div>
              <div>
                <strong style="margin: 42px 0 14px;padding-bottom: 8px;border-bottom: 1px solid var(--paper-line);font-size: 24px;letter-spacing: -.025em;scroll-margin-top: 24px;">AIRFOIL DESIGNER</strong>
                <p>Create 2D airfoils</p>
              </div>
            </div>
          </a>
          <a class="btn" href="#manual/wing-overview" style="display: block; padding: 16px;">
            <small>MODULES // 02</small>
            <div style="display: flex; justify-content: space-evenly;">
              <div style="align-content: center; padding: 8px;">
                <img src="v0.4/assets/IconPack/Classic/ComponentIcon.svg" height="96px">
              </div>
              <div>
                <strong style="margin: 42px 0 14px;padding-bottom: 8px;border-bottom: 1px solid var(--paper-line);font-size: 24px;letter-spacing: -.025em;scroll-margin-top: 24px;">WING DESIGNER</strong>
                <p>Create 3D wings and assemblies</p>
              </div>
            </div>
          </a>
        </div>
      </div>
      <p>
        Modules are strictly connected with each other. This simplified schematic shows the workflow applied between the modules.
      </p>
      <img src="v0.4/assets/Daedalus_modules_schematics.svg" alt="Modules Workflow" style="width: 100%;">  
      `
  },
  {
    group: "Program",
    id: "program-getting-started",
    title: "Getting started",
    edit_date: "11.11.2026",
    body: `
      <p>Once DAEDALUS program is started user will be welcomed by Home Screen of the program. Home Screen consists of Card which categories the buttons:</p>
      <ul>
          <li><b>New</b> allows stores 2 buttons: 1. <b>New Airfoil Design</b> - program opens in the Airfoil Module, 2. <b>New Wing Design</b> - program opens in Wing Module.</li>
          <li><b>Open</b> if any project has been created with Daedalus user can quickly get back to it from this level.</li>
          <li><b>User manual</b> if help is needed an online manual can be opened from here.</li>
          <li><b>Online Access</b> opens web browser with latest release notes or on the Daedalus website (requires ethernet connection)</li>
          <li><b>Preferences</b> opens preferences windows to edit the settings before working with program.</li>
      </ul>
      <img src="v0.4/assets/home_screen.png" width="100%"> 
      
      <h2>New Airfoil Design</h2>
      <p>Triggering the <i>New Airfoil Design</i> guides user directly to Airfoil Module where new airfoils can be created from scratch with precise control over the airfoils general shape and curvature.</p>
      <p>Open a new project and a default airfoil is created. It can be accessed via Airfoil Tree. Use available widgets to load a reference airfoil or adjust the parameters standalone to achieve the desired shape.</p>
      <p>Once the airfoil forming is completed it can be:</p>
      <ul>
        <li>Assigned to any segment in the Wing Module to create 3D wing.</li>
        <li>Saved to '.arf.ddls' format to preserve the shape and append it in different projects.</li>
        <li>Exported to '.dxf' format and imported to any CAD software.</li>
      </ul>

      <h2>New Wing Design</h2>
      <p>Triggering the <i>New Wing Design</i> guides user directly to Wing Module where new Wings can be created from scratch. 
      Wings are part of components, which are supposed to work as a wing assembly for multi-element wings, wings with flaps & slots or similar. 
      Each wing than stores the segments which are closely connected to airfoil and therefore give the wing its shape.
      Inside Wing Module a basic Airfoil shape editing tools are available.</p>
      <p>Open a new project and a default empty component is created. It can be accessed via Object Tree. 
      Use available widgets to add new Wing and at least 2 segments at different spans to create 3D wing consisting of 4 surfaces. Modify the parameters of Component, Wing, Segment and Airfoil to achieve the desired shape.</p>
      <p>Once the design of the wing is satisfactory it can be:</p>
      <ul>
        <li>Saved to '.ddls' format to preserve the shape parameters and settings.</li>
        <li>Exported to '.step' format and imported to any CAD software.</li>
      </ul>
      `
  },
  {
    group: "Program",
    id: "program-common-widgets",
    title: "Common Widgets",
    edit_date: "02.11.2026",
    body: `
      <p>There are 2 types of widgets in the Daedalus program. 
        <strong>Common widgets</strong> are widgets shared between the modules. 
        They are unrelated to geometries and actions performed to airfoils and wings, as they mostly interact with program or project.
        They can also provide a basis or storage for the geometry related functions.</p>

      <h2 id="MenuBar">Menu Bar</h2>
      <p> The Menu Bar widget allows user to interact with: project - <span class="highlight">File Menu</span>, module - <span class="highlight">Module Menu</span> and program - <span class="highlight">Program Menu</span>. 
        It also provides a storage for the module-related functions. 
        It also allows user to control currently displayed widgets in the module via - <span class="highlight">Window Menu</span>.</p>
        <p> The following menus are part of the Menu Bar and are common between the modules: </p>

      <h3 id="FileMenu">File Menu</h3>
      <p>The main goal is to give a user control over the project, therefore these functions are available:</p>
      <ul>
          <li><b>New:</b> Start a new project.</li>
          <li><b>Open:</b> Load an existing project file.</li>
          <li><b>Save:</b> Save your current project. (Quick Save)</li>
          <li><b>Save as:</b> Save your current project as a new project.</li>
          <li><b>Edit project description:</b> Provide or edit the description of the project.</li>
          <li><b>Export:</b> Export 3D model to STEP format</li>
          <li><b>Exit:</b> Closes program after clarification.</li>
      </ul>

      <h3 id="WindowMenu">Window Menu</h3>
      <p>The main goal is to give a user control over the widgets displayed in program's window. 
        Although each module has it's own widgets, the following function is shared across all modules:</p>
      <ul>
          <li><b>Reset Layout:</b> Return widgets back to default state.</li>
      </ul>

      <h3 id="ModuleMenu">Module menu</h3>
      <p>Allows user to change between the modules. Available modules are:</p>
      <ul>
        <li><a href="#manual/airfoil-overview" class="button-link">Airfoil Designer</a></li>
        <li><a href="#manual/wing-overview" class="button-link">Wing Designer</a></li>
      </ul>

      <h3 id="ProgramMenu">Program Menu</h3>
      <p> Allows user to interact and get information about the program itself. Basic interactions are:</p>
      <ul>
          <li><b>User Manual:</b> If user gets lost while using program, user manual can be displayed from here.</li>
          <li><b>About:</b> Show information about the program.</li>
          <li><b>Preferences:</b> Adjust program settings.</li>
      </ul>
      <h2>Tool Bar</h2>
      <p>Tool Bar has been created to expose the most useful or frequently used functions. 
        In v0.4 the toolbar has been divided to groups. 
        One is common between modules and shows the project related functions.</p>
      <div style="display: flex; justify-content: space-evenly;">
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/NewFile.svg" height="48px">
          <span>New Project</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/OpenFile.svg" height="48px">
          <span>Open Project</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/SaveProject.svg" height="48px">
          <span>Save Project</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/EditDescription.svg" height="48px">
          <span>Edit Description</span>
        </div>
      </div>
      
      <h2>Description Widget</h2>
      <p>Description widget consists of:</p>
      <ul>
        <li><span>Preview text area with edit button</span>
          <p>Preview of the description is displayed in a dockable widget it is to prevent accidental editing of the text.
            To edit the text press the <b>Edit</b> button, either in a widget or in a File Menu. It triggers the:</p></li>
        <li><span>Pop-up window with editable text area and buttons save and cancel</span>
          <p>Here a text can be edited. Press <b>Save</b> to apply the changes. Press <b>Cancel</b> to reject the changes and restore previous description.</p></li>
      </ul>
      <h2>Logger Console</h2>
      <p>The logger console has been created to display the <b><i>toolout.log</i></b> file which is created every time the program starts. 
        This file stores the log about the triggered actions and their output. It stores several log levels: DEBUG, INFO, WARNING, ERROR, CRITICAL.
        This file can be shared with developer completely voluntarily to help with bug-fixing in the program.</p>
      <p>The logger console displays only limited information, it is: INFO, WARNING, ERROR, CRITICAL.
        It helps user to understand if the action has been finished or whether any errors appeared during function execution, likely cause or tip to resolve the issue.</p>
      `
  },
  {
    group: "Program",
    id: "program-preferences",
    title: "Preferences & Settings",
    edit_date: "11.11.2026",
    body: `
      <p>Preferences window allows user to customize the program settings according to users needs.<br> It consists of 3 tabs, one for the general settings and two for modules.</p>
      <h2>General</h2>
      <img src="v0.4/assets/general_preferences.png" alt="preferences general performance" style="height: 45vh; max-height: 400px;"/>
      <p><strong>Units</strong> - sets units <span class="highlight">FOR STEP EXPORT ONLY! (at least for now)</span></p>
      <ul>
        <li><strong>Length:</strong> allows to set length unit (for now only meters available)</li>
        <li><strong>Angle:</strong> allows to set angle unit (for now only radians)</li>
      </ul>
      <p><strong>General performance: </strong> Allows user to choose the details level in graphics rendering. Performance level is set using slider where 10 is lowest and 100 is highest detail level.</p>
      <p><strong>Color Scheme: </strong> since v0.4 it is possible to change the color scheme of the program, for users who prefer more colorful or dark themes. Currently 4 schemes are available.</p>
      <ul>
        <li><strong>Daedalus-Light</strong> specific theme design around light colors of color palette intended for the program. <strong>Default theme</strong></li>
        <li><strong>Daedalus-Dark</strong> specific theme design around darker colors of color palette intended for the program.</li>
        <li><strong>Light</strong> plain bright scheme, default for the PyQt6 widgets with minor changes.</li>
        <li><strong>Dark</strong> plain dark scheme based on GitHub users recommendation for PyQt6 dark themes. </li>
      </ul>
      <p><strong>Beta features</strong> unlocks functions that are not well tested or stable. Used at user's own risk!</p>
      `
  },
  {
    group: "Airfoil Designer",
    id: "airfoil-overview",
    title: "Airfoil Designer overview",
    edit_date: "05.12.2026",
    body: `
      <div class="message-card" purpose="warning" style="display: none;">
        <div class="message-stripe"></div>

        <div class="message-content">
          <div class="message-icon">
            <span>⚠</span>
          </div>

          <div class="message-main">
            <div class="message-heading">
              <span class="message-label">DEVELOPMENT NOTICE</span>

              <span class="message-status">
                <span class="message-dot"></span>
                WORK IN PROGRESS
              </span>
            </div>

            <h3>This article is under development</h3>

            <p>
              This article is currently being developed and refined.
              Some descriptions may be incomplete or subject to change.
            </p>

            <div class="message-footer">
              <span class="message-code">ARTICLE // MODULE / AIRFOIL</span>
              <span class="message-meta">STATUS: IN DEVELOPMENT</span>
            </div>
          </div>
        </div>

        <div class="message-stripe"></div>
      </div>

      <p>
        Airfoil designer module allows user to design, modify and export airfoils using control points and geometry tools. <br>
        Airfoils are defined as 4 splines, each for:
      </p>
      <ul>
        <li>Pressure Side</li>
        <li>Suction Side</li>
        <li>Leading Edge</li>
        <li>Trailing Edge</li>
      </ul>
      <p>
        It is believed that with such definition it would be easier to create such airfoil and ensure clean geometry to any CFD software as well as manufacturing.
        To Help with creation of airfoil, designer consists of widgets and other elements such as:
      </p>
      <ul>
        <li>Common Widgets</li>
        <li>Module Specific Widgets</li>
        <li>2D Viewport with grid and ruler</li>
        <li>Reference handling functions</li>
        <li>Refined geometry definition</li>
      </ul>
      <img src="v0.4/assets/AirfoilDesigner/airfoil_designer_elements.jpg" alt="Airfoil Designer Elements" style="width: stretch;"/>
      `
  },
    {
    group: "Airfoil Designer",
    id: "airfoil-widgets",
    title: "Widgets overview",
    edit_date: "05.12.2026",
    body: `
      <p>Airfoil Designer is equipped with a set of widgets to help navigate and speed up the workflow. Instead of common widgets several widgets have been designed solely for AD.</p>

      <h2 id="ADMenuBar">Menu Bar overview</h2>

      <h3>File menu</h3>
      <p>See the <a href="#manual/program-common-widgets/FileMenu">File menu details</a></p>
          
      <h3>Edit menu</h3>
      <p>Allows user to interact with Airfoil Designer. Contains basic functionality required to create, recreate, modify, reload airfoils</p>
      <ul>
          <li><b>Add Airfoil:</b> Add a new airfoil to your project.</li>
          <li><b>Duplicate Airfoil:</b> Select an airfoil than create it's duplicate.</li>
          <li><b>Append Airfoil:</b> Import an airfoil from a '.arf.ddls' file.</li>
          <li><b>Delete Airfoil:</b> Remove the selected airfoil.</li>
          <li><b>Save Airfoil:</b> Save the selected airfoil to a standalone '.arf.ddls' file.</li>
          <li><b>Export Airfoil:</b> Export the selected airfoil to a DXF format.</li>
          <li><b>Flip Airfoil:</b> Flip the selected airfoil horizontally.</li>
          <li><b>Rename Airfoil:</b> Change the name of the selected airfoil. In case of conflict unique name will be assigned.</li>
          <li><b>Fit to Reference:</b> Fit the airfoil to a reference. <a href="#manual/airfoil-fit2ref">Learn more</a></li>
      </ul>

      <h3 id="ADReferenceMenu">Reference menu</h3>
      <p>Allows user to interact with References in the Airfoil Designer's background. Contains basic functionality required to add, manage and edit reference airfoils. <a href="#manual/airfoil-reference">Learn more about references</a>:</p>
      <ul>
          <li><b>Add Reference:</b> Add a new reference airfoils to your project.</li>
          <li><b>Manage Reference:</b> References can be deleted or edited.</li>
          <li><b>Reference instances:</b> Below the two mentioned functions a list of currently available references is populated. Select or deselect references here to show or hide them in viewport.</li>
      </ul>

      <h3>View menu</h3>
      <p>Allows user to control the viewport</p>
      <ul>
        <li><b>Fit View:</b> resets the view. Selected airfoil will appear in the center of the screen.</li>
      </ul>

      <h3>Window menu</h3>
      <p>See the <a href="#manual/program-common-widgets/WindowMenu">Window menu details</a>.</p>

      <h3>Module menu</h3>
      <p>See the <a href="#manual/program-common-widgets/ModuleMenu">Module menu details</a>.</p>

      <h3>Program menu</h3>
      <p>See the <a href="#manual/program-common-widgets/ProgramMenu">Program menu details</a>.</p>

      <h2>Tool Bar</h2>
      <p>As an addition to the Common Toolbar, each module is equipped with it's own set of tools. 
        For Airfoil Designer following tools were exposed.</p>
      <div style="display: flex; justify-content: space-evenly;">
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/AddAirfoil.svg" height="48px">
          <span>New Airfoil</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/AppendAirfoil.svg" height="48px">
          <span>Append Airfoil</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/DeleteAirfoil.svg" height="48px">
          <span>Delete Airfoil</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/FlipAirfoil.svg" height="48px">
          <span>Flip Airfoil</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/SaveAirfoil.svg" height="48px">
          <span>Save Airfoil</span>
        </div>
      </div>
        
      <h2 id="ADViewport">Viewport overview</h2>
      <p>Airfoil Designer is equipped with OpenGL 2D viewport. It is partially interactive and is mostly used to display the geometry being created and it's references.</p>
      <h3>Navigation</h3>
      <table style="width: stretch;">
        <caption>List of navigation options in 2D viewport</caption>
        <thead>
          <tr>
            <th>Action</th>
            <th>Key</th>
            <th>Trigger</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Translate</td>
            <td>Middle Mouse Button (MMB)</td>
            <td>Press&Hold</td>
          </tr>
          <tr>
            <td>Zoom in/out</td>
            <td>Middle Mouse Button (MMB)</td>
            <td>Scroll up/down</td>
          </tr>
          <tr>
            <td>Zoom in/out</td>
            <td>Middle Mouse Button (MMB) + Shift</td>
            <td>Press&Hold</td>
          </tr>
        </tbody>
      </table>
      
      <h3>Elements</h3>
      <ul>
        <li><b>Wireframe:</b> shows a shape of an airfoil. Consists of four splines created from control points</li>
        <li><b>Control points:</b> visualization of points defining splines, each color represents different spline Control Point.</li>
        <li><b>Construction:</b> shows a connection between control points</li>
        <li><b>Grid:</b> displays a net in the background to help visualize dimensions and to navigate</li>
        <li><b>Ruler:</b> shows a dimensions that grid represents, at the same time show a project unit</li>    
      </ul>
      <img src="v0.4/assets/AirfoilDesigner/AD_Viewport.png" alt="Airfoil Designer Elements" style="width: 100%;"/>
        
      <h2 id="ADArfTree">Airfoil Tree overview</h2>
      <p>Airfoil tree widget is essential element of Airfoil Designer workflow. 
      It's primary function is to display all the airfoils in current project. 
      Secondary, it is necessary to select an airfoil in the widget to perform some operations (e.g. delete an airfoil, fit2reference or flip).
      </p>
      <p>Since v0.4 airfoils must have unique names as it is main link between objects.</p>
      <p>Airfoils in Daedalus are created using 4 splines which are represented in a list below main airfoil. 
      Although selecting any child of parent airfoil can influence other widgets and actions, program always remembers the main airfoil.
      Airfoil Tree shows following information</p>
      <ul>
          <li><b>Name:</b> shows names of airfoils in the project</li>
          <li><b>Elements:</b> shown after expanding the list. They link to each spline creating an airfoil.</li>
          <li><b>Type:</b> is strongly connected to the splines. It tells what type of continuity between edges (or how many control points define the spline anchors)</li>
          <li><b>Last modification:</b> shows a last modification date</li>
          <li><b>Creation Date:</b> shows a date of airfoil creation</li>
        </ul>
      <img src="v0.4/assets/AirfoilDesigner/AD_AirfoilTree.png" alt="Airfoil Designer Elements" style="height: 30vh; max-width: 100%;"/>
        
      <h2 id="ADParamTab">Parameter Table overview</h2>

      <p> Parameter table widget shows parameters of a selected airfoil. Table is divided into 4 columns:
        <ul>
        <li><strong>Parameter:</strong> name of the parameter</li>
        <li><strong>Value:</strong> modifiable value of the parameter. To change the value use arrows or input new value in the input box. If value is incorrect parameter will go back to last know value.</li>
        <li><strong>Nominal:</strong> shows the parameter value before change</li>
        <li><strong>Unit:</strong> shows a unit of the parameter</li>
      </ul>
      <p>Use arrow up <button>⯅</button> to increase value and arrow down <button>⯆</button> to decrease value of parameter in the same row.
      It is possible to change the increasement/decreasement value by holding keyboard keys while clicking on Left Mouse Button. Allowed modifiers are:</p>
      <ul>
        <li><strong>LMB:</strong> 0.1</li>
        <li><strong>LMB+Shift:</strong> 1.0</li>
        <li><strong>LMB+Ctrl:</strong> 0.01</li>
      </ul>
      </p>
      <img src="v0.4/assets/AirfoilDesigner/AD_ParamTable.png" alt="Airfoil Designer Elements" style="height: 45vh; max-height: 400px;"/><br>

      <h2 id="ADParamTab">Statistics Table overview</h2>

      <p>Statistics table widget shows statistics of selected airfoil. Table is divided into 4 columns:
        <ul>
        <li><strong>Statistic:</strong> name of the statistics</li>
        <li><strong>Value:</strong> shows the calculated value.</li>
        <li><strong>Nominal:</strong> shows the value before changes</li>
        <li><strong>Unit:</strong> shows a unit of the displayed statistic</li>
      </ul>
      <p>More details about displayed values can be found here: <a href="#manual/airfoil-geometry/AirfoilStats">Airfoil Statistics</a></p>
      <img src="v0.4/assets/AirfoilDesigner/AD_StatisticsTable.png" alt="Airfoil Designer Elements" style="height: 25vh; max-height: 400px;"/><br>

      <h2 id="ADParamTab">Reference Widget overview</h2>

      <p> Reference Widget widget allows to manage references in the project. It consists of:
      <ul>
        <li><strong>List:</strong> with 4 columns:
          <ul>
            <li><b>Name:</b> name of the reference</li>
            <li><b>Format:</b> format of the reference e.g. XY_points or DDLS</li>
            <li><b>Visible:</b> inside this column a checkbox appears. On check an airfoil is displayed in viewport, uncheck to hide.</li>
          </ul></li>
        <li><button>+</button> button to add new reference.</li>
        <li><button>-</button> button to remove selected references. Works for multi-select.</li>
        <li><button>Edit</button> button to scale the XY-point references.</li>
      </ul>
      <p>More details about references can be found here: <a href="#manual/airfoil-references">Airfoil References</a></p>
      <img src="v0.4/assets/AirfoilDesigner/AD_ReferenceWidget.png" alt="Airfoil Designer Elements" style="height: 20vh; max-height: 400px;"/><br>
      `
  },
  {
    group: "Airfoil Designer",
    id: "airfoil-geometry",
    title: "Airfoils",
    edit_date: "06.12.2026",
    body: `
    <p>Daedalus first and foremost goal is to help to create detailed, high quality, parametric airfoils with preserved continuity between the establishing curves.</p>

    <p>Each airfoil is defined by set of <i><b>parameters</b></i> and <i><b>attributes</b></i>. 
    For each of four establishing splines they generate a set of points which are used as anchors and poles for the created splines. This way a curve for:</p>
    <ul>
      <li>Pressure Side</li>
      <li>Suction Side</li>
      <li>Leading Edge</li>
      <li>Trailing Edge</li>
    </ul>
    <p>is created with a possibility to preserve G1 or G2 continuity between the splines.</p>
    <p>The outcome of the airfoil creation is spline based, CAD ready airfoil, which can be controlled via set of <i><b>statistics</b></i>.</p>

    <h2>Operations on Airfoils</h2>
    <p>Airfoil Designer module is equipped with certain set of functions to manage the airfoils.</p>

    <h3>Editing the shape</h3>
    <p>This is the most important operation available to be performed in the Airfoil Designer.
    It relies on three widgets. First is the <a href="#manual/airfoil-widgets/ADAirfoilTree">Airfoil Tree</a> which requires user to select specific airfoil (or airfoil's element) from the Tree.
    Selecting the airfoil triggers:</p>
    <ul>
      <li><a href="#manual/airfoil-widgets/ADParameterTable">the Parameter Table</a><span> where parameters creating an airfoil can be adjusted using buttons. 
      Use arrow up <button>⯅</button> to increase value and arrow down <button>⯆</button> to decrease value of parameter in the specified row. 
      It is possible to change the increasement/decreasement value by holding keyboard keys while clicking on Left Mouse Button. Allowed modifiers are:</span>
      <ul>
        <li><strong>LMB:</strong> +/- 0.1</li>
        <li><strong>LMB+Shift:</strong> +/- 1.0</li>
        <li><strong>LMB+Ctrl:</strong> +/- 0.01</li>
      </ul></li>
      <li><a href="#manual/airfoil-widgets/ADStatisticsTable">the Statistics Table</a><span> where appropriate statistics can be controlled.</span></li>
      <li><a href="#manual/airfoil-widgets/ADViewport">2D Viewport</a><span> where an airfoil is displayed and it's shape and placement can be checked.</span></li>
    </ul>

    <h3>Create New</h3>
    <p>A new airfoil with a unique name and default set of parameters is created.</p>

    <h3>Duplicate</h3>
    <p>Select an Airfoil in <a href="#manual/airfoil-widgets/ADAirfoilTree">Airfoil Tree</a>. A new airfoil with unique name is created with parameters from the selected airfoil.</p>

    <h3>Save Airfoil</h3>
    <p>It is possible to save a single airfoil instead of the whole Daedalus Project. First select an airfoil in <a href="#manual/airfoil-widgets/ADAirfoilTree">Airfoil Tree</a>. 
    Call for <i>Save Airfoil</i> function. A dialog will open asking for the name and location of the selected Airfoil. Press <i>Save</i> to save the airfoil. 
    The airfoil will also be renamed according to specified name. It is possible to rename airfoil beforehand to omit specifying the name in dialog.</p>

    <h3>Append Airfoil</h3>
    <p>Any airfoil saved in '.arf' (Daedalus airfoil format of v0.3) and/or '.arf.ddls' (Daedalus airfoil format of v0.4) can be imported to Daedalus project.
    Call for <i>Append Airfoil</i> function opens a dialog where an airfoil from an existing file can be appended into the project. An airfoil can than be freely edited or used in other modules right away.</p>
    
    <div class="message-card" purpose="info">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>ℹ</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">IMPORTANT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              VERSION CHANGE
            </span>
          </div>

          <h3>Airfoil definition changed</h3>

          <p>
            If an airfoil is imported from an older version of Daedalus projects a shape of an airfoil can be changed due to changes in definition of airfoil creation. A check is advised.
          </p>

        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

    <h3>Delete</h3>
    <p>If an airfoil is no longer required in the project it can be deleted from the program.
    First select an airfoil in <a href="#manual/airfoil-widgets/ADAirfoilTree">Airfoil Tree</a>. Call for <i>Delete Airfoil</i> function.
    A warning will appear to confirm that deletion is intentional. Accepting deletion removes an airfoil from a Project.</p>

    <div class="message-card" purpose="info">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>ℹ</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">IMPORTANT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              LACK OF FEATURE
            </span>
          </div>

          <h3>Lacking function</h3>

          <p>
            Daedalus program doesn't have the UNDO button yet. Really double check whether you want to remove objects from your program.
          </p>

        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

    <h3>Flip Airfoil Horizontally</h3>
    <p>Since a lot of airfoil in the online database are aircraft aerodynamic profiles they feature a shape with a positive camber. This design allows to generate a Lift in the programs Coordinate System.
    For the cases where a downforce producing airfoil is required an airfoil can be created to match the reference airfoil from database and than by calling the <i>Flip Airfoil Horizontally</i> an airfoil will switch chamber angle.
    </p>
    <p>This airfoil changes the LE, TE angles and wedge angles. It also swaps the position of Pressure and Suction side to follow their function in the flow.</p>
    
    <h3>Export Airfoil</h3>
    <p>Airfoils created in Daedalus are just a set of parameters which using the appropriate equations create a splines. 
    Yet, this set of parameters is not universal between softwares, therefore if an airfoil is to be used especially in the CAD software it needs to be exported to any of the standard formats.</p>
    <p>At this moment Daedalus can export airfoils to '.dxf' format. To do so select desired airfoil in <i>Airfoil Tree</i> and trigger <i>Export Airfoil</i> function. 
    A dialog pops out and asks for the exported file name and directory. Confirm the operation to finish the process.</p>

    <h3>Rename Airfoil</h3>
    <p>Airfoils in the project can be renamed, but they must have unique names as it is the way to match them to correct 3D objects after project is saved.</p>
    <p>Execute <i>Rename Airfoil</i> function and specify the new name. The name will be checked and modified by internal <i>ensure_unique_name</i> process.
    If the name is already taken by different airfoil last modified airfoil will be changed and an integer will be added to its end. (e.g. Airfoil.001)</p>

    <h3>Fit to Reference</h3>
    <p>It is possible to match the selected airfoil to the specified reference, by using a process which iteratively reduces the distance between the airfoil and the reference.</p>
    <p>For detailed process description check the article: <a href="#manual/airfoil-fit2ref">File menu details</a></p></p>

    <h2>Attributes</h2>
    <p><i>Attributes do not hold any numerical value but rather a specific setting, key-word, or they point to specific object.</i></p>
    <p>An airfoil object itself does not have an attributes but the individual splines do have <b>1 attribute</b>:</p>
    <table>
      <caption>List of attributes</caption>
      <thead>
        <tr>
          <th>Attribute</th>
          <th>Allowed Values</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Type</b></td>
          <td><b>G1, G2</b></td>
          <td>Specify the continuity between the connecting spline. It increases number of poles creating the spline.</td>
        </tr>
      </tbody>
    </table>

    <h2>Parameters</h2>
    <p><i>Parameters store the numerical values (integers or float).</i></p>
    <p>An airfoil object stores the parameters defining the overall shape of the airfoil. It has <b>8 main parameters</b>:</p>
    <table style="width: stretch;">
      <caption>List of airfoil parameters</caption>
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>origin X</b></td>
          <td>A shift of all control points in the World-Coordinate-System X direction</td>
        </tr>
        <tr>
          <td><b>origin Y</b></td>
          <td>A shift of all control points in the World-Coordinate-System Y direction</td>
        </tr>
        <tr>
          <td><b>stretch</b></td>
          <td>A distance between the Leading and Trailing Edge anchor points, responsible for airfoil length</td>
        </tr>
        <tr>
          <td><b>incline</b></td>
          <td>An angle between the Leading and Trailing Edge anchor points, responsible for airfoil stagger</td>
        </tr>
        <tr>
          <td><b>LE/TE thickness</b></td>
          <td>A distance between anchor points of Leading or Trailing Edge</td>
        </tr>
        <tr>
          <td><b>LE/TE angle</b></td>
          <td>An angle of Leading or Trailing Edge anchor points inclination, increases airfoil's chamber</td>
        </tr>
      </tbody>
    </table>

    <p>Individual splines can be further refined with detailed set of parameters. Each spline has <b>6 additional parameters</b>:</p>
    <table>
      <caption>List of detailed curve parameters</caption>
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>wedge</b><br><small>LE/TE: ps_wedge, ss_wedge <br>PS/SS: fwd_wedge, rwd_wedge</small></td>
          <td>an angle between tangency control point and the anchor point, 0 means perpendicular relation, increasing/decreasing the wedge would make an airfoil progressively thicker/thinner</td>
        </tr>
        <tr>
          <td><b>tan</b><br><small>LE/TE: ps_tan, ss_tan <br>PS/SS: fwd_tan, rwd_tan</small></td>
          <td>defines a distance from the anchor point to second control point responsible for defining the tangency</td>
        </tr>
        <tr>
          <td><b>slope</b><br><small>LE/TE: ps_slope, ss_slope <br>PS/SS: fwd_slope, rwd_slope</small></td>
          <td>an angle between curvature control point and the tangency point, 0 means inline with tangency point, increasing/decreasing the value changes the curvature flow resulting in local deformations</td>
        </tr>
        <tr>
          <td><b>curv</b><br><small>LE/TE: ps_curv, ss_curv <br>PS/SS: fwd_curv, rwd_curv</small></td>
          <td>defines a distance from the second point (so called tangency point) to third control point responsible for defining the curvature</td>
        </tr>
      </tbody>
    </table>

    <h2 id="AirfoilStats" >Statistics</h2>
    <p><i>Statistics store the numerical values (integers or float).</i></p>
    <p>An airfoil object has been equipped with <b>5 statistics</b> that can be follow through the airfoil creation.</p>
    <table>
      <caption>List of statistics</caption>
      <thead>
        <tr>
          <th>Statistic</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Chord</b></td>
          <td>Calculated distance between axial furthermost point on the Leading Edge and the furthermost point on the Trailing Edge. Value is calculated as a distance between two point.</td>
        </tr>
        <tr>
          <td><b>Position LE X</b></td>
          <td>Position in X direction in the World-Coordinate-System of furthermost point on the Leading Edge</td>
        </tr>
        <tr>
          <td><b>Position LE Y</b></td>
          <td>Position in Y direction in the World-Coordinate-System of furthermost point on the Leading Edge</td>
        </tr>
        <tr>
          <td><b>Position TE X</b></td>
          <td>Position in X direction in the World-Coordinate-System of furthermost point on the Trailing Edge</td>
        </tr>
        <tr>
          <td><b>Position TE Y</b></td>
          <td>Position in Y direction in the World-Coordinate-System of furthermost point on the Trailing Edge</td>
        </tr>
      </tbody>
    </table>

    <h2>Changelog</h2>
    <details>
      <summary><b>New Airfoil definition</b></summary>
      <p>
        Several changes were made in the Airfoil Designer including a new airfoil definition. New airfoil definition divides the airfoil's parameters into:<br>
          - <b>main parameters</b> - which allow to specify thickness, length and angles<br>
          - <b>curvature parameters</b> - which refine the airfoil and control the shape of the curves
      </p>
    </details>

    <details>
      <summary><b>Airfoils</b></summary>
      <p>
        There are several operations to be performed on airfoil in v0.4 which can be:<br>
        - Select via: <b>Airfoil Tree Widget</b><br>
        - Modified via: <b>Edit menu</b>, <b>Parameter Table Widget</b>, <b>Tool Bar Widget</b><br>
        - Analyzed via: <b>Statistics Table</b>
      </p>
    </details>

    <details>
      <summary><b>Operation changes</b></summary>
      <p>New functions:</p>
      <ul>
        <li><b>Duplicate</b> selected airfoil</li>
        <li><b>Fit to Reference</b> shows a widgets where iteratively an airfoil can be matched with a reference</li>
      </ul>
      <p>Removed functions:</p>
      <ul>
        <li><b>Airfoil description</b> option was removed and replaced with <b>Project description</b></li>
      </ul>
    </details>
    `
  },
  {
    group: "Airfoil Designer",
    id: "airfoil-references",
    title: "References",
    edit_date: "05.12.2026",
    body: `
      <p>Daedalus allows to load an airfoil from an external source and to display it in the background in the Airfoil Designer Module as a reference. 
      Such airfoil will appear behind the displayed airfoil and can guide the user to modify the parameters in the way to resemble it's shape or compare one to another.</p>
      
      <div class="message-card" purpose="info">
        <div class="message-stripe"></div>

        <div class="message-content">
          <div class="message-icon">
            <span>ℹ</span>
          </div>

          <div class="message-main">
            <div class="message-heading">
              <span class="message-label">IMPORTANT NOTICE</span>

              <span class="message-status">
                <span class="message-dot"></span>
                LACK OF FEATURE
              </span>
            </div>

            <h3>References are not saved</h3>

            <p>
              Reference airfoil will not be a part of export or will not be saved in the project therefore on restart repeated import is required.
            </p>

          </div>
        </div>

        <div class="message-stripe"></div>
      </div>

      <p>The workflow between References and Airfoils was described using the simplified schematic</p>
      <img src="v0.4/assets/AirfoilDesigner/References_schematics.svg" alt="Modules Workflow" style="width: 100%;">

      <h2>Importing the references</h2>
      <p>It is possible to load as a reference following airfoil format:</p>
      <ul>
        <li><strong>XY-point</strong> - a point cloud/XY points/selig format is a well known format for airfoil shape storage. Download it from any database and load to the Daedalus as reference. This reference has <b>grey</b> solid edges</li>
        <li><strong>Daedalus v0.3 .arf</strong> - a save format form previous version Daedalus program. Since airfoil definition has changed and load-up from old format file may be corrupted it is possible to check imported geometery with reference. This reference is displayed with <b>standard-color</b> dashed edges. (Reference is loaded and rendered with old algorythm to ensure the same shape).</li>
        <li><strong>Daedalus v0.4 .arf.ddls</strong> - any airfoil saved standalone can be imported as reference. This reference is displayed with <b>standard-color</b> dashed edges.</li>
      </ul>
      <p>Use <i>Add reference</i> function in <i>Reference Menu</i> or press <button>+</button> in <i>Reference Widget</i>. A dialog opens asking to specify an airfoil to load as a reference.
      Select and Confirm to add a Reference. Loaded reference will appear in the list and in reference menu.</p>
      <p>Use checkbox next to reference name and type to enable-disable reference display in the viewport.</p>

      <h2>Removing references</h2>
      <p>Use <i>Manage reference</i> function in <i>Reference Menu</i> or directly the <i>Reference Widget</i>. 
      Select at least one airfoil in the list and than press <button>-</button> to remove the references.</p>

      <h2>Editing references</h2>
      <p>Editing is only possible for references defined as <strong>XY-point</strong>.</p>
      <p>Select an airfoil from the list. Press <button>Edit</button> button. 
      A pop-up dialog appears and asks for the scaling factor of a reference airfoil. 
      Confirm the input value and an airfoil will be scaled automatically  in the viewport. 
      Last scaling factor is remembered.</p>

      <h2>Fit to references</h2>
      <p>An algorithm which tries to match the DDLS CAD airfoil to reference from XY-point. To reverse engineer reference, if you will.
      As this is quite complex process a dedicated article has been created to describe it: <a href="#manual/airfoil-fit2ref">Fit2Ref</a></p>
      `
  },
  {
    group: "Airfoil Designer",
    id: "airfoil-fit2ref",
    title: "Fit to references",
    edit_date: "11.12.2026",
    body: `
      <p>
      This guide explains how to use <b>Fit Airfoil to Reference</b> function in the Airfoil Designer to make a Daedalus parametric airfoil follow a reference imported from <b>XY-point cloud</b>.
      </p>

      <h2>Before you start</h2>
      <ol>
        <li>Open or create a project and select the airfoil you want to modify in the Airfoil Designer tree. The fit starts from this airfoil's current shape.</li>
        <li>Prepare your reference. The algorithm currently accepts '.txt', and '.dat' files. Coordinate files should contain one ordered airfoil contour with finite X/Y coordinates.</li>
        <li>If you want to modify the reference airfoil before fitting use <a href="#manual/airfoil-widgets/ADReferenceMenu">Airfoil Designer Reference Widgets</a>.
        If the reference already meets your expectation you can load it directly in the Fit to Reference widget.</li>
      </ol>


      <div class="message-card" purpose="info">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>ℹ</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">IMPORTANT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              DISCLAIMER
            </span>
          </div>

          <h3>Fitting only the geometry</h3>

          <p>
            Keep in mind that the fit is geometric: it matches contours, not lift, drag, stability, or other aerodynamic properties.
          </p>

        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

      <h2>Workflow</h2>
      <ol>
        <li>Open <b>Fit to Reference</b> for the selected airfoil.</li>
        <li>Choose a project reference from <b>Reference airfoil</b>, or select <b>Add reference…</b> to load a file. Check that the preview displays the intended reference and its four colored regions.</li>
        <li>Review the four <b>LE / TE definitions</b>. They are percentages of chord, measured from 0% at the leading edge to 100% at the trailing edge. 
        The LE positions define where the leading-edge cap joins the pressure and suction surfaces; the TE positions define the corresponding trailing-edge joins.
        Move the divisions if they cut across an important shape feature or leave a region empty. The preview updates automatically.</li>
        <li>In <b>Parameter specification</b>, check the parameters that should be allowed to change. Start with only the parameters relevant to the mismatch. Leave unrelated parameters unchecked.</li>
        <li>Optionally enter a minimum and/or maximum for each selected parameter. Values use the units shown in the table. Leave a field blank when you do not need an additional limit. 
        To keep a parameter fixed, uncheck it; if it must remain selected, set equal minimum and maximum values.</li>
        <li>Keep the automatic safeguards in mind: tangent and curvature lengths must stay positive, and spline slopes are restricted to ±60°. User limits must be compatible with these safe ranges</li>
        <li>Set <b>Maximum optimizer evaluations</b>. The default is a practical starting budget, not a required number of iterations or a guarantee of convergence.</li>
        <li>Select <b>Proceed</b>. The preview, residual plot, parameter values, and region-distance table update while fitting. Use <b>Cancel</b> to abandon the run.</li>
        <li>When fitting finishes, inspect the overlaid contours and the LE, TE, PS, and SS minimum, maximum, and average distances. 
        Review the residual plot for persistent regional errors and the preview connectors for local departures.</li>
        <li>If the result is not satisfactory, close or cancel without accepting it, adjust the divisions, parameter selection, or bounds, and try again. 
        If the residual pattern suggests a different local solution, start from a different plausible airfoil shape.</li>
        <li>Select <b>Done</b> to accept a successful fit. Only the selected airfoil parameters are applied to the original airfoil; cancelling or a failed run does not apply a partial fit.</li>
      </ol>

      <p>Parameter selections, bounds, reference choice, and divisions are remembered as fitting preferences on this computer. 
      Review them when fitting a different airfoil; limits that were useful for one shape may be unsuitable for another.</p>

      <h2>Best practices</h2>
      <ul>
        <li>Begin with the fewest parameters that can explain the visible mismatch. 
        For example, correct overall placement or chord/thickness and angles before freeing multiple spline-curvature handles. 
        Then address the specific LE, pressure-side, or suction-side region that remains discrepant.</li>
        <li>Add parameter families in stages. A smaller parameter set is easier to interpret and lets the evaluation budget focus on fewer coupled variables.</li>
        <li>Use bounds to encode design knowledge and prevent implausible changes. Tighten them around a known feasible range rather than opening very wide ranges in the hope that the optimizer will find a good shape.</li>
        <li>Keep trailing-edge tangent and curvature bounds especially deliberate.
        The fit gives TE contour samples less influence than the other regions, but explicitly anchors the TE endpoints. 
        This reduces chasing isolated noisy tip points; it does not make an unsuitable TE division or unrealistic TE shape acceptable.</li>
        <li>Treat the preview and per-region errors as complementary evidence. A low average can conceal a localized error, so inspect maximum distance and the connector plot as well.</li>
        <li>Increase the evaluation limit only after checking divisions and narrowing the parameter set. More evaluations cannot fix a malformed reference, incompatible geometry, or an unsuitable set of bounds.</li>
        <li>Save a copy of an important starting airfoil before accepting a fit if you want a convenient way to compare alternatives.</li>
      </ul>

      <h2>Understanding the results</h2>

      <p>The results table gives minimum, maximum, and average contour distances for each of the four regions in the reference's coordinate units. 
      The residual plot uses distances normalized by reference chord, making its scales more comparable between differently sized airfoils. 
      These values are geometric distances, not anyhow connected to aerodynamic performance.</p>

      <p>The checklist's average-distance target is a visual aid, not a certification that the shape is suitable for a particular application. 
      The optimizer is bounded and local: it returns the best feasible candidate it evaluated for the selected starting airfoil, divisions, parameters, and bounds. 
      It does not guarantee a global best fit or aerodynamic equivalence.</p>

      <p>Despite many attempt's to calibrate the fitting algorithm after the fitting manual adjustment may still be required. 
      It is therefore recommended to treat the fitting as a guide for good match with original airfoil that still needs manual refinement. 
      With increased database of airfoil to adjust the fitting factors future version should be able to fine-tune the process.</p>

      <h2>Troubleshooting</h2>
      <table style="width: stretch;">
        <thead>
          <tr>
            <th>Symptom</th>
            <th>What to check</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>No usable surfaces or preview</td>
            <td>Check that the coordinate file contains enough finite X/Y points in a single ordered contour. Confirm that the LE and TE divisions are valid.</td>
          </tr>
          <tr>
            <td>Zero chord or empty region</td>
            <td>Check that the reference has nonzero chord and that each LE division is ahead of its corresponding TE division.</td>
          </tr>
          <tr>
            <td>A bound is rejected</td>
            <td>Use finite numeric values in the displayed units. Ensure minimum is no greater than maximum and that the limits allow the automatic slope or positive-length safeguards.</td>
          </tr>
          <tr>
            <td>Fit cannot find a valid shape</td>
            <td>Restore a plausible starting shape, fit fewer parameters, and tighten bounds that permit extreme coupled changes. Self-intersecting candidate contours are rejected.</td>
          </tr>
          <tr>
            <td>Fit finishes with visible residuals</td>
            <td>Inspect which region remains high, verify its divisions, and enable or free only the parameter family that can affect it. Try another plausible starting shape if the fit appears trapped.</td>
          </tr>
          <tr>
            <td>TE maximum remains high</td>
            <td>Inspect the TE division and tip coordinates. A sharp or noisy tip may not be representable by a smooth parametric edge; avoid fitting isolated coordinate noise.</td>
          </tr>
          <tr>
            <td>Fit stops before the shape is satisfactory</td>
            <td>Check whether the evaluation limit was reached. First review the selected parameters and bounds; then increase the limit if a useful search is still underway.</td>
          </tr>
        </tbody>
      </table>

      <p>For implementation details, calibration examples, tests, weighting, and the optimizer's exact objective, the relevant code documentation will be created.</p>
      `
  },
  {
    group: "Wing Designer",
    id: "wing-overview",
    title: "Wing Designer overview",
    edit_date: "20.12.2026",
    body: `
    <!-- Wing Workbench Section -->
    <div class="message-card" purpose="warning" style="display: none;">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>⚠</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">DEVELOPMENT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              WORK IN PROGRESS
            </span>
          </div>

          <h3>This article is under development</h3>

          <p>
            This article is currently being developed and refined.
            Some descriptions may be incomplete or subject to change.
          </p>

          <div class="message-footer">
            <span class="message-code">ARTICLE // MODULE / AIRFOIL</span>
            <span class="message-meta">STATUS: IN DEVELOPMENT</span>
          </div>
        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

    <p>
      Wing Designer was created to assemble full wings from created / established in Airfoil Designer profiles.
      This module allows user to design, modify and export 3D wing geometries<br>
      Wings are defined as a structures consisting of:
    </p>
    <ul>
      <li><b>Components:</b> Primary object consists of wing (representation of e.g. Rear Wing in race car )</li>
      <li><b>Wings:</b> Secondary object consists of segments (representation of e.g. 1st Wing of Rear Wing )</li>
      <li><b>Segments:</b> Constructional element of the wing. Give Wing a shape (representation of e.g. Ribs inside Wing )</li>
    </ul>
    <img src="v0.4/assets/WingDesigner/wing_workbench.png" alt="Wing Workbench" style="width: 100%;"/>
    <h2>Workflow for creating the wings</h2>
    <p>
      There are two ways to create the Wings in Daedalus program.
    </p>
    <h3>1. From Airfoil Designer</h3>
    <img src="v0.4/assets/WingDesigner/wing_modeling_approach_1.svg" alt="Wing Workbench" style="width: 100%;"/>
    <p>Starting from Airfoil Designer</p>
    <ol>
      <li>Start from Airfoil Designer</li>
      <li>Create new Airfoil object or append an airfoil</li>
      <li>In Airfoil Designer <b>general and detail parameters</b> of an airfoil can be accessed.</li>
      <li>Move to Wing Designer module once Airfoil satisfies your needs</li>
      <li>Create new Component (if none are available)</li>
      <li>Create new Wing (if none are available)</li>
      <li>Create new Segment (if none are available)</li>
      <li>Link Segment airfoil to airfoil created in Airfoil Designer module. Airfoils are matched by their names.</li>
      <li>Adjust parameters create or duplicate segments and wings to finalize the design. To access detailed airfoil's parameter move back to Airfoil Module</li>
    </ol>
    <h3>2. From Wing Designer</h3>
    <img src="v0.4/assets/WingDesigner/wing_modeling_approach_2.svg" alt="Wing Workbench" style="width: 100%;"/>
    <p>Using only the Wing Designer</p>
    <ol>
      <li>Start from Wing Designer</li>
      <li>Create new Component (if none are available)</li>
      <li>Create new Wing (if none are available)</li>
      <li>Create new Segment (if none are available)</li>
      <li>New Segments automatically creates new airfoil. This airfoil has default parameters. They can be changed by clicking on Airfoil in Object Tree but <b>only on the general level</b>.</li>
      <li>Adjust parameters create or duplicate segments and wings to finalize the design. To access detailed airfoil's parameter move back to Airfoil Module</li>
    </ol>
      `
  },
  {
    group: "Wing Designer",
    id: "wing-widgets",
    title: "Widgets overview",
    edit_date: "20.12.2026",
    body: `
      <h2>Menu Bar overview</h2>
      <h3>File menu</h3>
      <p>See the <a href="#manual/program-overview/FileMenu">File menu details</a>.</p>
      <h3>Edit menu</h3>
      <p>Allows user to interact with Airfoil Designer. Contains basic functionality required to create, recreate, modify, reload airfoils</p>
      <ul>
        <li><b>Rename Object:</b></li>
        <li><b>Add Component:</b> Add a new component to your project.</li>
        <li><b>Duplicate Component:</b> Copies selected component.</li>
        <li><b>Delete Component:</b> deletes selected component from a project.</li>
        <li><b>Add Wing:</b> adds new wing under selected component</li>
        <li><b>Duplicate Wing:</b> Copies selected wing.</li>
        <li><b>Delete Wing:</b> deletes selected wing from a component</li>
        <li><b>Add Segment:</b> adds a new segment to selected wing</li>
        <li><b>Duplicate Segment:</b> Copies selected segment.</li>
        <li><b>Delete Segment:</b> removes selected segment from wing</li>
      </ul>

      <h3>View menu</h3>
      <p>Allows user to select preset view direction</p>
        <ul>
          <li><b>X+:</b> X axis points at the camera</li>
          <li><b>Y+:</b> Y axis points at the camera</li>
          <li><b>Z+:</b> Z axis points at the camera</li>
          <li><b>X-:</b> X axis points away from the camera</li>
          <li><b>Y-:</b> Y axis points away from the camera</li>
          <li><b>Z-:</b> Z axis points away from the camera</li>
        </ul>
      
      <h3>Window menu</h3>
      <p>See the <a href="#manual/program-common-widgets/WindowMenu">Window menu details</a>.</p>

      <h3>Module menu</h3>
      <p>See the <a href="#manual/program-common-widgets/ModuleMenu">Module menu details</a>.</p>

      <h3>Program menu</h3>
      <p>See the <a href="#manual/program-common-widgets/ProgramMenu">Program menu details</a>.</p>

      <h2>Tool Bar</h2>
      <p>As an addition to the Common Toolbar, each module is equipped with it's own set of tools. 
        For Wing Designer following tools were exposed.</p>
      <div style="display: flex; justify-content: space-evenly;">
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/AddComponent.svg" height="48px">
          <span>Add Component</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/DeleteComponent.svg" height="48px">
          <span>Delete Component</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/AddWing.svg" height="48px">
          <span>Add Wing</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/DeleteWing.svg" height="48px">
          <span>Delete Wing</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/AddSegment.svg" height="48px">
          <span>Add Segment</span>
        </div>
        <div style="display: grid; justify-items: center; background-color: var(--soft); padding: 8px; border-radius: 8px;">
          <img src="v0.4/assets/IconPack/Classic/DeleteSegment.svg" height="48px">
          <span>Delete Segment</span>
        </div>
      </div>
      
      <h2>Viewport overview</h2>
      <p>Wing Designer is equipped with OpenGL 3D viewport. It is partially interactive and is mostly used to display the geometry being created.</p>
      <h3>Navigation</h3>
      <table style="width: stretch;">
        <caption>List of navigation options in 3D viewport</caption>
        <thead>
          <tr>
            <th>Action</th>
            <th>Key</th>
            <th>Trigger</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rotate</td>
            <td>Middle Mouse Button (MMB)</td>
            <td>Press&Hold</td>
          </tr>
          <tr>
            <td>Translate</td>
            <td>Middle Mouse Button + Ctrl (MMB + Ctrl)</td>
            <td>Press&Hold</td>
          </tr>
          <tr>
            <td>Zoom in/out</td>
            <td>Middle Mouse Button (MMB)</td>
            <td>Scroll up/down</td>
          </tr>
        </tbody>
      </table>
        
      <h3>Elements</h3>
      <p>Viewport displays certain objects: </p>
      <ul>
        <li><b>Wireframe:</b> shows a shape of an airfoil. Consists of four splines created from control points</li>
        <li><b>Control points:</b> visualization of points defining splines, each color represents different spline Control Point.</li>
        <li><b>Construction:</b> shows a connection between control points</li>
        <li><b>Grid:</b> displays a net in the background to help visualize dimensions and to navigate</li>
        <li><b>Ruler:</b> shows a dimensions that grid represents, at the same time show a project unit</li>    
      </ul>
      <img src="v0.4/assets/WingDesigner/WD_Viewport.jpg" alt="Wing Designer Elements" style="width: 100%;"/>
        
      <h2 id="ObjectTree">Object Tree</h2>
      <p>
      Wing storage widget display all the Wing Designer objects in current project. 
      To perform some operations (e.g. delete a segment) it is necessary to select one element in the widget. 
      Object Tree displays following elements:
      </p>
      <ul>
        <li><b>Name:</b> unique object name</li>
        <li><b>Last Modification:</b> last edit date</li>
        <li><b>Creation Date:</b> date of when object was first created</li>
      </ul>
      <img src="v0.4/assets/WingDesigner/WD_Storage.jpg" alt="Wing Designer Storage" style="height: 37vh; max-height: 400px;"/>

      <h2 id="WDParamTab">Parameter Table overview</h2>
      <p> Parameter table widget shows parameters of a selected airfoil. Table is divided into 4 columns:
        <ul>
        <li><strong>Parameter:</strong> name of the parameter</li>
        <li><strong>Value:</strong> modifiable value of the parameter. To change the value use arrows or input new value in the input box. If value is incorrect parameter will go back to last know value.</li>
        <li><strong>Nominal:</strong> shows the parameter value before change</li>
        <li><strong>Unit:</strong> shows a unit of the parameter</li>
      </ul>
      <p>Use arrow up <button>⯅</button> to increase value and arrow down <button>⯆</button> to decrease value of parameter in the same row.
      It is possible to change the increasement/decreasement value by holding keyboard keys while clicking on Left Mouse Button. Allowed modifiers are:</p>
      <ul>
        <li><strong>LMB:</strong> 0.1</li>
        <li><strong>LMB+Shift:</strong> 1.0</li>
        <li><strong>LMB+Ctrl:</strong> 0.01</li>
      </ul>
      </p>
      <img src="v0.4/assets/AirfoilDesigner/AD_ParamTable.png" alt="Airfoil Designer Elements" style="height: 45vh; max-height: 400px;"/><br>

      <h2 id="WDParamTab">Statistics Table overview</h2>

      <p>Statistics table widget shows statistics of selected airfoil. Table is divided into 4 columns:
        <ul>
        <li><strong>Statistic:</strong> name of the statistics</li>
        <li><strong>Value:</strong> shows the calculated value.</li>
        <li><strong>Nominal:</strong> shows the value before changes</li>
        <li><strong>Unit:</strong> shows a unit of the displayed statistic</li>
      </ul>
      <p>More details about displayed values can be found here: <a href="#manual/airfoil-geometry/AirfoilStats">Airfoil Statistics</a></p>
      <img src="v0.4/assets/AirfoilDesigner/AD_StatisticsTable.png" alt="Airfoil Designer Elements" style="height: 25vh; max-height: 400px;"/><br>

    `
  },
  {
    group: "Wing Designer",
    id: "components-geometry",
    title: "Components",
    edit_date: "11.12.2026",
    body: `
    <p>
    Components are wings assemblies. When group all surface objects in the project. 
    From their Local-Coordinate-System a Wing and than segments are created and transformed.
    Each component is defined by set of <i><b>wings</b></i> and <i><b>parameters</b></i>.
    </p>   
    
    <h2>Operations on Components</h2>
    <p>Wing Designer module is equipped with certain set of functions to manage the components.</p>

    <h3>Component translation</h3>
    <p>This is the basic operation to be performed in the Wing Designer.
    It relies on three widgets. First is the <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a> which requires user to select specific component from the Tree.
    Selecting the component triggers:</p>
    <ul>
      <li><a href="#manual/wing-widgets/WDParameterTable">the Parameter Table</a><span> where parameters of component can be adjusted. 
      Use arrow up <button>⯅</button> to increase value and arrow down <button>⯆</button> to decrease value of parameter in the specified row. 
      It is possible to change the increasement/decreasement value by holding keyboard keys while clicking on Left Mouse Button. Allowed modifiers are:</span>
      <ul>
        <li><strong>LMB:</strong> +/- 0.1</li>
        <li><strong>LMB+Shift:</strong> +/- 1.0</li>
        <li><strong>LMB+Ctrl:</strong> +/- 0.01</li>
      </ul></li>
      <li><a href="#manual/wing-widgets/WDStatisticsTable">the Statistics Table</a><span> where appropriate statistics can be controlled.</span></li>
      <li><a href="#manual/wing-widgets/WDViewport">3D Viewport</a><span> where the component represented as coordinate system is displayed.</span></li>
    </ul>

    <h3>Create New</h3>
    <p>A new component with a unique name and default set of parameters is created.</p>

    <h3>Duplicate</h3>
    <p>Select a Component in <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a>. A new component with all it's wings and segments is created with unique name and all parameters are copied.</p>

    <h3>Delete</h3>
    <p>
    If a component is no longer required in the project it can be deleted from the project.
    First select a component in <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a>. Trigger <i>Delete Component</i> function.
    </p>

    <div class="message-card" purpose="info">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>ℹ</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">IMPORTANT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              LACK OF FEATURE
            </span>
          </div>

          <h3>Lacking function</h3>

          <p>
            Daedalus program doesn't have the UNDO button yet. Really double check whether you want to remove objects from your program.
          </p>

        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

    <h3>Rename</h3>
    <p>In Wing Designer there is no separate function for each object to rename. To change components name use <i><b>Rename Object</b></i> function. 
    Objects must have unique names.The name will be checked and modified by internal <i>ensure_unique_name</i> process.
    If the name is already taken by different component last modified component name will be changed and an integer will be added to its end. (e.g. Component.001)</p>

    <h2 id="ComponentParameters">Parameters</h2>
    <p><i>Parameters store the numerical values (integers or float).</i></p>
    <p>A component object stores the parameters defining the transformation of all its wings. It has <b>3 parameters</b>:</p>
    <table style="width: stretch;">
      <caption>List of component parameters</caption>
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>origin X</b></td>
          <td>Transformation of Wings' Local-Coordinate-System the World-Coordinate-System X direction</td>
        </tr>
        <tr>
          <td><b>origin Y</b></td>
          <td>Transformation of Wings' Local-Coordinate-System the World-Coordinate-System Y direction</td>
        </tr>
        <tr>
          <td><b>origin Y</b></td>
          <td>Transformation of Wings' Local-Coordinate-System the World-Coordinate-System Z direction</td>
        </tr>
      </tbody>
    </table>

    <h2 id="ComponentStats" >Statistics</h2>
    <p><i>Statistics store the numerical values (integers or float).</i></p>
    <p>A component has been equipped with <b>1 statistic</b> that can be follow through the airfoil creation. In the future more statistics will appear.</p>
    <table>
      <caption>List of statistics</caption>
      <thead>
        <tr>
          <th>Statistic</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Wings number</b></td>
          <td>Shows how many wings are in the component</td>
        </tr>
      </tbody>
    </table>
    `
  },
  {
    group: "Wing Designer",
    id: "wings-geometry",
    title: "Wings",
    edit_date: "11.12.2026",
    body: `
    <p>
    Wings in Daedalus are sets of segments connected by surface. 
    Since segment is defined by airfoil and airfoil is made out of 4 splines, a new set of four splines is created connecting anchor points. 
    Between connecting splines a loft surface is created assuring smooth When group all surface objects in the project. 
    Each component is defined by set of <i><b>segments</b></i> and <i><b>attributes</b></i>.
    The outcome of the airfoil creation is Loft-Surface based, CAD ready wing, which can be controlled via set of <i><b>statistics</b></i>.</p>

    <h2>Operations on Wings</h2>
    <p>Wing Designer module is equipped with set of functions to manage the wing.</p>

    <h3>Editing the shape</h3>
    <p>Editing the shape of the wing is performed indirectly by moving the <i><b>segments</b></i> or by changing the <i><b>connection attribute</b></i>.</p>

    <h3>Create New</h3>
    <p>A new wing with a unique name and default set of parameters is added to the component.</p>

    <h3>Duplicate</h3>
    <p>Select a wing in <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a>. A new wing with unique name is created with parameters from the selected wing.</p>

    <h3>Delete</h3>
    <p>
    If a wing is no longer required in the project it can be deleted from the project.
    First select a wing in <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a>. Trigger <i>Delete Wing</i> function.
    </p>

    <div class="message-card" purpose="info">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>ℹ</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">IMPORTANT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              LACK OF FEATURE
            </span>
          </div>

          <h3>Lacking function</h3>

          <p>
            Daedalus program doesn't have the UNDO button yet. Really double check whether you want to remove objects from your program.
          </p>

        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

    <h3>Rename</h3>
    <p>In Wing Designer there is no separate function for each object to rename. To change wing name use <i><b>Rename Object</b></i> function. 
    Objects must have unique names.The name will be checked and modified by internal <i>ensure_unique_name</i> process.
    If the name is already taken by different component last modified component name will be changed and an integer will be added to its end. (e.g. Wing.001)</p>

    <h2>Attributes</h2>
    <p><i>Attributes do not hold any numerical value but rather a specific setting, key-word, or they point to specific object.</i></p>
    <p>Wing object have <b>2 attributes</b>:</p>
    <table>
      <caption>List of attributes</caption>
      <thead>
        <tr>
          <th>Attribute</th>
          <th>Allowed Values</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>direction</b></td>
          <td><b>Z+</b></td>
          <td>Specify direction of where the wing will grow. Segments will be offset along this axis.</td>
        </tr>
        <tr>
          <td><b>connection</b></td>
          <td><b>Interpolated, Approximated</b></td>
          <td>Specify the method of creating the connecting splines in wings. Changes the look of the Loft-Surface.</td>
        </tr>
      </tbody>
    </table>

    <h2 id="WingStats">Statistics</h2>
    <p><i>Statistics store the numerical values (integers or float).</i></p>
    <p>Wing object has currently <b>3 statistics</b>.</p>
    <table>
      <caption>List of statistics</caption>
      <thead>
        <tr>
          <th>Statistic</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Segments Number</b></td>
          <td>Total number of segments that define the wing.</td>
        </tr>
        <tr>
          <td><b>Span</b></td>
          <td>Shows the span of the wing defined as the distance between first and last segment of the wing measured from LE.</td>
        </tr>
        <tr>
          <td><b>Incline</b></td>
          <td>An angle between the the ground surface and wing measured from LE.</td>
        </tr>
      </tbody>
    </table>
    `
  },
  {
    group: "Wing Designer",
    id: "segments-geometry",
    title: "Segments",
    edit_date: "20.12.2026",
    body: `
    <!-- Wing Workbench Section -->
      <div class="message-card" purpose="warning" style="display: none;">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>⚠</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">DEVELOPMENT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              WORK IN PROGRESS
            </span>
          </div>

          <h3>This article is under development</h3>

          <p>
            This article is currently being developed and refined.
            Some descriptions may be incomplete or subject to change.
          </p>

          <div class="message-footer">
            <span class="message-code">ARTICLE // MODULE / AIRFOIL</span>
            <span class="message-meta">STATUS: IN DEVELOPMENT</span>
          </div>
        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

    <p>
    Segments are elements of the wing that creates the wing shape (like a ribs) and are anchor for airfoils created in Airfoil Designer. 
    Each segment is defined by set of <i><b>parameters</b></i> and <i><b>attributes</b></i>.
    </p>

    <h2>Operations on Segments</h2>
    <p>Wing Designer module is equipped with certain set of functions to manage the segments.</p>

    <h3>Transformation</h3>
    <p>
    It relies on three widgets. First is the <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a> which requires user to select specific segment from the Tree.
    Selecting the segment triggers:</p>
    <ul>
      <li><a href="#manual/wing-widgets/WDParameterTable">the Parameter Table</a><span> where parameters creating an airfoil can be adjusted using buttons. 
      Use arrow up <button>⯅</button> to increase value and arrow down <button>⯆</button> to decrease value of parameter in the specified row. 
      It is possible to change the increasement/decreasement value by holding keyboard keys while clicking on Left Mouse Button. Allowed modifiers are:</span>
      <ul>
        <li><strong>LMB:</strong> +/- 0.1</li>
        <li><strong>LMB+Shift:</strong> +/- 1.0</li>
        <li><strong>LMB+Ctrl:</strong> +/- 0.01</li>
      </ul></li>
      <li><a href="#manual/wing-widgets/WDStatisticsTable">the Statistics Table</a><span> where appropriate statistics can be controlled.</span></li>
      <li><a href="#manual/wing-widgets/WDViewport">3D Viewport</a><span> where a segment is displayed and it's shape and placement can be checked.</span></li>
    </ul>

    <h3>Add Segment</h3>
    <p>A new segment with a unique name and default set of parameters is created.</p>

    <h3>Duplicate</h3>
    <p>Select a segment in <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a>. A new segment with unique name is created with parameters from the selected segment.</p>

    <h3>Delete</h3>
    <p>
    If a segment is no longer required in the project it can be deleted from the project.
    First select a segment in <a href="#manual/wing-widgets/WDObjectTree">Object Tree</a>. Trigger <i>Delete Segment</i> function.
    </p>

    <div class="message-card" purpose="info">
      <div class="message-stripe"></div>

      <div class="message-content">
        <div class="message-icon">
          <span>ℹ</span>
        </div>

        <div class="message-main">
          <div class="message-heading">
            <span class="message-label">IMPORTANT NOTICE</span>

            <span class="message-status">
              <span class="message-dot"></span>
              LACK OF FEATURE
            </span>
          </div>

          <h3>Lacking function</h3>

          <p>
            Daedalus program doesn't have the UNDO button yet. Really double check whether you want to remove objects from your program.
          </p>

        </div>
      </div>

      <div class="message-stripe"></div>
    </div>

    <h3>Rename</h3>
    <p>In Wing Designer there is no separate function for each object to rename. To change segment's name use <i><b>Rename Object</b></i> function. 
    Objects must have unique names.The name will be checked and modified by internal <i>ensure_unique_name</i> process.
    If the name is already taken by different segment last modified component name will be changed and an integer will be added to its end. (e.g. Component.001)</p>

    <h2>Attributes</h2>
    <p><i>Attributes do not hold any numerical value but rather a specific setting, key-word, or they point to specific object.</i></p>
    <p>Segments have <b>1 attribute</b>:</p>
    <table>
      <caption>List of attributes</caption>
      <thead>
        <tr>
          <th>Attribute</th>
          <th>Allowed Values</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>airfoil</b></td>
          <td><b>Available airfoil from Airfoil Designer</b></td>
          <td>Specify the name of the airfoil from Airfoil Designer to define shape of the segment in the airfoil. <b>The same airfoil can be used multiple times.</b></td>
        </tr>
      </tbody>
    </table>

    <h2>Parameters</h2>
    <p><i>Parameters store the numerical values (integers or float).</i></p>
    <pSegment object stores the parameters defining the position of the shape defining airfoil in the wing. It has <b>3 parameters</b>:</p>
    <table style="width: stretch;">
      <caption>List of airfoil parameters</caption>
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>position X</b></td>
          <td>A shift of an airfoil in the Component-Coordinate-System X direction</td>
        </tr>
        <tr>
          <td><b>position Y</b></td>
          <td>A shift of an airfoil in the Component-Coordinate-System Y direction</td>
        </tr>
        <tr>
          <td><b>span</b></td>
          <td>A shift of an airfoil in the Component-Coordinate-System Z direction</td>
        </tr>
      </tbody>
    </table>

    <h2 id="SegmentStats" >Statistics</h2>
    <p><i>Statistics store the numerical values (integers or float).</i></p>
    <p>Segment object has <b>4 statistics</b>.</p>
    <table>
      <caption>List of statistics</caption>
      <thead>
        <tr>
          <th>Statistic</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Position LE X</b></td>
          <td>Position in X direction in the Component-Coordinate-System of furthermost point on the Leading Edge</td>
        </tr>
        <tr>
          <td><b>Position LE Y</b></td>
          <td>Position in Y direction in the Component-Coordinate-System of furthermost point on the Leading Edge</td>
        </tr>
        <tr>
          <td><b>Position TE X</b></td>
          <td>Position in X direction in the Component-Coordinate-System of furthermost point on the Trailing Edge</td>
        </tr>
        <tr>
          <td><b>Position TE Y</b></td>
          <td>Position in Y direction in the Component-Coordinate-System of furthermost point on the Trailing Edge</td>
        </tr>
      </tbody>
    </table>

    <h2>Changelog</h2>
    <details>
      <summary><b>New way of assigning airfoils to segment</b></summary>
      <p>
        From v0.4 to assign the Airfoil to segment simply search it in the dropdown list in the segment attribute.
      </p>
    </details>

    <details>
      <summary><b>Airfoils</b></summary>
      <p>
        Airfoils and Segments are not the same, but Wing module allows to modify the general airfoil attributes.
      </p>
    </details>
    `
  },
];
