/** AIO route tree for the reusable GH Stories video player. */
export const pages: Record<string, any> = {
  home: {
    'main.player-page': {
      content: {
        'header.studio-topbar': {
          content: {
            'div.brand-block': {
              builder: "header",
              isRoot: true,
              content: {
                icon: "responsive design icon",
                title: 'Production Studio',
                subtitle: 'GH Stories Player',
              },
              config: {
                iconPosition: "left",
                size: "small"
              }
            },
          },
          'div.top-actions': {
            content: {
              'button#fullscreenButton.tool-button': { content: 'Fullscreen' },
              'button#hideUi.tool-button': { content: 'Hide UI' },
            },
          },
        },
      },
      'div.studio-workspace': {
        content: {
          'aside.editor-panel': {
            content: {
              'div.aio-editor-form': {
                builder: 'form',
                isRoot: true,
                content: [{
                  id: 'episode-form',
                  title: 'Episode settings',
                  column: 1,
                  row: [
                    { content: { type: 'select', id: 'episodeSource', label: 'Source', options: ['Loading...'] } },
                    { content: { type: 'select', id: 'sceneSelect', label: 'Scene', options: ['Loading...'] } },
                    { content: { type: 'number', id: 'durationInput', label: 'Duration', value: 58, min: 1, max: 600 } },
                    { content: { type: 'file', id: 'imageInput', label: 'Scene image', accept: 'image/*' } },
                    { content: { type: 'file', id: 'bgmInput', label: 'BGM', accept: 'audio/*' } },
                  ],
                }],
                config: { id: 'episode-form', submitButton: true, buttonText: 'Apply settings', title: 'Episode settings', minHeight: 'auto' },
              },
            },
          },
          'div.player-column': {
            content: {
              'div.control-strip': {
                content: {
                  'div.control-form': {
                    builder: 'form',
                    isRoot: true,
                    content: [{
                      id: 'player-control-form',
                      column: 6,
                      row: [
                        { content: { type: 'range', id: 'volumeInput', label: 'Volume', min: 0, max: 1, step: 0.01, value: 0.5 } },
                        { content: { type: 'dropdown', id: 'speedSelect', label: 'Speed', value: "1x", options: ['0.75x', '1x', '1.5x'] } },
                        { content: { type: 'dropdown', id: 'ratioSelect', label: 'Ratio', value: "9:16", options: ['9:16', '16:9'] } },
                        { content: { type: 'dropdown', id: 'framingSelect', label: 'Frame', value: "Fit", options: ['Fit', 'Fill'] } },
                        { content: { type: 'range', id: 'zoomInput', label: 'Zoom', min: 1, max: 2, step: 0.05, value: 1 } },
                        { content: { type: 'dropdown', id: 'formatSelect', label: 'Format', value: 'Auto/MP4', options: ['Auto/MP4', 'WebM'] } },
                      ],
                    }],
                    config: { id: 'player-control-form', submitButton: false, minHeight: '0px' },
                  },
                  'button#exportButton.export-button': { content: 'Export Video' },
                },
              },
              'div#stage.stage.vertical': {
                content: { 'canvas#canvas': { content: '' } },
              },
              'div.transport-row': {
                content: {
                  'button#playButton.transport-button': { content: 'Play' },
                  'button#replayButton.transport-button': { content: 'Replay' },
                  'div.transport-timeline': {
                    builder: 'input',
                    isRoot: true,
                    content: { type: 'range', id: 'scrubber', label: 'Timeline', min: 0, max: 58, step: 0.01, value: 0 },
                  },
                  'output#timeOutput': { content: '0.0s' },
                },
              },

            },
          },
        },
      },
    },
  },
};
