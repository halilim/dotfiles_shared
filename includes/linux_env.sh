export GNU_DATE=date
export GNU_DIRNAME=dirname
export GNU_FIND=find
export GNU_HEAD=head
export GNU_MKTEMP=mktemp
export GNU_NUMFMT=numfmt
export GNU_REALPATH=realpath
export GNU_SED=sed
export GNU_STAT=stat
export GNU_TOUCH=touch
export GNU_XARGS=xargs

export VISUAL=vim # Needed for `crontab -e` (`code --wait` doesn't work)

UPDATE_BACKUP_CMDS+=('dotfiles update')

export CLIP='xclip -sel clip'
export OPEN_CMD='nohup xdg-open'
export SPEEDTEST_CMD='speedtest'

if [[ -r /etc/lsb-release ]]; then
  # shellcheck disable=SC1091
  . /etc/lsb-release

  if [[ $DISTRIB_ID == Ubuntu ]]; then
    OMZ_PLUGINS+=(ubuntu)

    UPDATE_BACKUP_CMDS+=(
      'sudo apt update -qq'
      'sudo apt upgrade -qq -y'
    )

    if command -v snap > /dev/null 2>&1; then
      UPDATE_BACKUP_CMDS+=(
        'sudo snap refresh'
      )
    fi

    POST_INIT_HOOKS+=(
      "UPDATE_BACKUP_CMDS+=('[[ -e /var/run/reboot-required ]] && sudo reboot || true')"
    )
  fi
fi
