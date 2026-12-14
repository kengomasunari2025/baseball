// ベースボールノート（baseball）のテーブル定義【第3版】（詳細設計書 第3版 4章・supabase/schema.sql と同じ内容）
// API（入力チェック・テーブル名の確認）と画面（変換・差分）の両方が読み込む。
export const APP_ID = 'baseball';

export const TABLES = [
  {
    "table": "baseball_players",
    "label": "選手",
    "key": "players",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "number",
        "field": "number",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "pos",
        "field": "pos",
        "type": "text",
        "nullable": false,
        "default": ""
      }
    ]
  },
  {
    "table": "baseball_games",
    "label": "試合成績",
    "key": "games",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "date",
        "field": "date",
        "type": "date",
        "nullable": true,
        "default": null
      },
      {
        "name": "opponent",
        "field": "opponent",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "player_id",
        "field": "playerId",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "bat",
        "field": "bat",
        "type": "jsonb_object",
        "nullable": true,
        "default": null
      },
      {
        "name": "pit",
        "field": "pit",
        "type": "jsonb_object",
        "nullable": true,
        "default": null
      }
    ]
  },
  {
    "table": "baseball_tournaments",
    "label": "大会",
    "key": "tournaments",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "format",
        "field": "format",
        "type": "text",
        "nullable": false,
        "enum": [
          "league",
          "cup"
        ]
      },
      {
        "name": "teams",
        "field": "teams",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      },
      {
        "name": "scores",
        "field": "scores",
        "type": "jsonb_object",
        "nullable": false,
        "default": {}
      }
    ]
  },
  {
    "table": "baseball_settings",
    "label": "設定・画面の状態",
    "key": null,
    "keys": [
      "stats-tab",
      "tournament-cur"
    ],
    "kind": "settings",
    "pk": [
      "key"
    ],
    "order": "key",
    "columns": [
      {
        "name": "key",
        "field": "key",
        "type": "text",
        "nullable": false,
        "pattern": "^[a-z0-9-]{1,40}$"
      },
      {
        "name": "value",
        "field": "value",
        "type": "jsonb",
        "nullable": false
      }
    ]
  }
];

export const tableByName = (name) => TABLES.find((t) => t.table === name);
