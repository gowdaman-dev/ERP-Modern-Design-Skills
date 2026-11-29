#!/usr/bin/env bash
# ERP Modern Design Skills Hub Installer
# Installs any or all enterprise design skills into your project or agent environment.

set -e

REPO_URL="https://github.com/gowdaman-dev/ERP-Modern-Design-Skills"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" 2>/dev/null && pwd || echo "")"

TARGET_MODE="project"
TARGET_DIR="."
SELECTED_SKILL=""
INSTALL_ALL=false

show_help() {
  cat << EOF
ERP Modern Design Skills Hub Installer

Usage:
  ./install.sh [options]
  curl -fsSL https://raw.githubusercontent.com/gowdaman-dev/ERP-Modern-Design-Skills/main/install.sh | bash -s -- [options]

Options:
  -p, --project [DIR]   Install skill into project's .agents/skills/ (default: .)
  -g, --global          Install skill globally into ~/.gemini/config/skills/ or ~/.agents/skills/
  -s, --skill [NAME]    Specify a single skill to install (e.g. mullion)
  -a, --all             Install ALL available design skills in this hub
  -l, --list            List all available skills in this hub
  -h, --help            Show this help message

Examples:
  ./install.sh -s mullion -p .        # Install Mullion into current project
  ./install.sh --all -p .             # Install all design skills into current project
  ./install.sh -s mullion --global    # Install Mullion globally
  ./install.sh --list                 # List available design systems
EOF
}

get_skills_list() {
  if [[ -d "$SCRIPT_DIR/skills" ]]; then
    find "$SCRIPT_DIR/skills" -mindepth 1 -maxdepth 1 -type d -exec basename {} \;
  else
    echo "mullion"
  fi
}

list_skills() {
  echo "========================================================"
  echo "  Available Design Skills in ERP Modern Design Skills Hub"
  echo "========================================================"
  for sk in $(get_skills_list); do
    manifest="$SCRIPT_DIR/skills/$sk/SKILL.md"
    if [[ -f "$manifest" ]]; then
      desc=$(grep -m 1 "description:" "$manifest" -A 2 | tr '\n' ' ' | sed 's/description: >-//g' | sed 's/description://g' | xargs)
      echo "  • $sk"
      echo "    $desc"
      echo ""
    else
      echo "  • $sk"
    fi
  done
  echo "Install with: ./install.sh -s <name> -p <project-path>"
  echo "========================================================"
}

# Parse arguments
while [[ $# -gt 0 ]]; do
  case "$1" in
    -p|--project)
      TARGET_MODE="project"
      if [[ -n "$2" && "$2" != -* ]]; then
        TARGET_DIR="$2"
        shift 2
      else
        TARGET_DIR="."
        shift 1
      fi
      ;;
    -g|--global)
      TARGET_MODE="global"
      shift 1
      ;;
    -s|--skill)
      SELECTED_SKILL="$2"
      shift 2
      ;;
    -a|--all)
      INSTALL_ALL=true
      shift 1
      ;;
    -l|--list)
      list_skills
      exit 0
      ;;
    -h|--help)
      show_help
      exit 0
      ;;
    *)
      echo "Unknown option: $1"
      show_help
      exit 1
      ;;
  esac
done

# If no skill specified and not all, default to mullion
if [[ -z "$SELECTED_SKILL" && "$INSTALL_ALL" == false ]]; then
  SELECTED_SKILL="mullion"
fi

install_single_skill() {
  local sk="$1"
  local dest=""

  if [[ "$TARGET_MODE" == "global" ]]; then
    if [[ -d "$HOME/.gemini/config/skills" ]]; then
      dest="$HOME/.gemini/config/skills/$sk"
    else
      dest="$HOME/.agents/skills/$sk"
    fi
  else
    dest="$TARGET_DIR/.agents/skills/$sk"
  fi

  echo "--> Installing '$sk' to $dest..."
  mkdir -p "$dest"

  if [[ -n "$SCRIPT_DIR" && -d "$SCRIPT_DIR/skills/$sk" ]]; then
    cp -R "$SCRIPT_DIR/skills/$sk/"* "$dest/"
  else
    TMP_DIR=$(mktemp -d)
    git clone --depth 1 "$REPO_URL.git" "$TMP_DIR/repo" 2>/dev/null
    cp -R "$TMP_DIR/repo/skills/$sk/"* "$dest/"
    rm -rf "$TMP_DIR"
  fi
  echo "    ✔ '$sk' installed."
}

echo "========================================================"
echo "  ERP Modern Design Skills Hub Installer"
echo "  Target Mode: $TARGET_MODE ($TARGET_DIR)"
echo "========================================================"

if [[ "$INSTALL_ALL" == true ]]; then
  for sk in $(get_skills_list); do
    install_single_skill "$sk"
  done
else
  install_single_skill "$SELECTED_SKILL"
fi

echo ""
echo "✔ Installation complete!"
echo "How to use with AI Agents (Antigravity, Gemini, Claude, Copilot):"
if [[ "$INSTALL_ALL" == true ]]; then
  echo "  Ask: \"Style this dashboard using the mullion design system.\""
else
  echo "  Ask: \"Style this dashboard using the $SELECTED_SKILL design system.\""
fi
echo "Read SKILLS.md for full catalog, tokens, and prompt recipes."
echo "========================================================"
