// Store the current editor instance
let editor = null;
let currentUser = null;

// Define toolbar configurations for each role
const toolbarConfigs = {
  instructor: {
    toolbarButtons: {
      moreText: {
        buttons: [
          "bold",
          "italic",
          "underline",
          "strikeThrough",
          "subscript",
          "superscript",
          "fontFamily",
          "fontSize",
          "textColor",
          "backgroundColor",
          "clearFormatting",
        ],
      },
      moreParagraph: {
        buttons: [
          "alignLeft",
          "alignCenter",
          "alignRight",
          "alignJustify",
          "formatOLSimple",
          "formatOL",
          "formatUL",
          "paragraphFormat",
          "paragraphStyle",
          "lineHeight",
          "outdent",
          "indent",
          "quote",
        ],
      },
      moreRich: {
        buttons: [
          "insertLink",
          "insertImage",
          "insertVideo",
          "insertTable",
          "emoticons",
          "specialCharacters",
          "insertHR",
        ],
      },
      moreMisc: {
        buttons: ["undo", "redo", "fullscreen", "selectAll", "html", "help"],
        align: "right",
      },
    },
    quickInsertEnabled: true,
    imageUpload: true,
    videoUpload: true,
    fileUpload: true,
  },

  student: {
    toolbarButtons: {
      moreText: {
        buttons: ["bold", "italic", "underline", "fontSize", "textColor"],
      },
      moreParagraph: {
        buttons: [
          "alignLeft",
          "alignCenter",
          "alignRight",
          "formatOL",
          "formatUL",
          "outdent",
          "indent",
        ],
      },
      moreRich: {
        buttons: ["insertLink"],
      },
      moreMisc: {
        buttons: ["undo", "redo"],
        align: "right",
      },
    },
    quickInsertEnabled: false,
    imageUpload: false,
    videoUpload: false,
    fileUpload: false,
  },

  commenter: {
    toolbarButtons: {
      moreText: { buttons: [] }, // no editing
      moreMisc: { buttons: [] },
    },
    quickInsertEnabled: false,
    edit: false, // read-only content
  },
};

// Initialize editor with role-specific configuration
function initEditor(role) {
  // Destroy existing editor if present
  if (editor) {
    editor.destroy();
  }

  // Get the configuration for this role
  const config = toolbarConfigs[role];

  // Add common settings
  const editorConfig = {
    ...config,
    heightMin: 300,
    events: {
      initialized: function () {
        console.log(`Editor initialized for role: ${role}`);
      },
    },
  };

  // Initialise the editor
  editor = new FroalaEditor("#editor", editorConfig);
}

// Handle login
function login(role) {
  currentUser = role;

  // Update UI to show current user
  const userBadge = document.getElementById("current-user");
  userBadge.innerHTML = `
        <span class="user-badge ${role}">
            Currently logged in as: ${role.toUpperCase()}
        </span>
    `;

  // Initialise editor with appropriate configuration
  initEditor(role);
}

// Initialise with instructor role by default
window.addEventListener("DOMContentLoaded", function () {
  login("instructor");
});