
    const schema = {
  "asyncapi": "2.5.0",
  "info": {
    "title": "unit-comments",
    "description": "Specification for comments as part of the unit data.",
    "license": {
      "name": "CC0 1.0",
      "url": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "version": " - click on schema id to expand",
    "contact": {
      "name": "Home of iqb-specifications (German only)",
      "url": "https://iqb-specifications.github.io/"
    }
  },
  "channels": {
    "iqb_data_structures": {
      "subscribe": {
        "operationId": "Please select one schema",
        "message": {
          "messageId": "select_schema",
          "x-parser-message-name": "select_schema"
        }
      }
    }
  },
  "components": {
    "schemas": {
      "metadata-values": {
        "$id": "unit-comments@0.1",
        "$schema": "http://json-schema.org/draft-07/schema#",
        "title": "Unit comments.",
        "description": "Specification for comments as part of the unit data.",
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "id": {
              "description": "Id to resolve references between comments",
              "type": "number",
              "examples": [
                311558,
                312235
              ],
              "x-parser-schema-id": "<anonymous-schema-2>"
            },
            "body": {
              "description": "Formatted Html text optional with embedded images",
              "type": "string",
              "x-parser-schema-id": "<anonymous-schema-3>"
            },
            "commentator": {
              "description": "Full name of person giving the comment",
              "type": "string",
              "x-parser-schema-id": "<anonymous-schema-4>"
            },
            "parentComment": {
              "description": "If this comment is a reply to another comment, its Id is given.",
              "type": "number",
              "x-parser-schema-id": "<anonymous-schema-5>"
            },
            "isHidden": {
              "description": "Comments can be hidden as a way of archiving old comments without deleting",
              "type": "boolean",
              "default": false,
              "x-parser-schema-id": "<anonymous-schema-6>"
            },
            "createdAt": {
              "description": "Timestamp of creation",
              "type": "string",
              "examples": [
                "2026-04-09T13:15:10.977Z"
              ],
              "x-parser-schema-id": "<anonymous-schema-7>"
            },
            "changedAt": {
              "description": "Timestamp of last change",
              "type": "string",
              "examples": [
                "2026-04-09T13:15:10.977Z"
              ],
              "x-parser-schema-id": "<anonymous-schema-8>"
            },
            "itemUuids": {
              "description": "References to items of the unit",
              "type": "array",
              "items": {
                "type": "string",
                "x-parser-schema-id": "<anonymous-schema-10>"
              },
              "examples": [
                "9139ae8f-2ad1-4ecd-8e97-5ce456bf2951"
              ],
              "x-parser-schema-id": "<anonymous-schema-9>"
            }
          },
          "required": [
            "id",
            "body"
          ],
          "additionalProperties": false,
          "x-parser-schema-id": "<anonymous-schema-1>"
        },
        "x-parser-schema-id": "unit-comments@0.1"
      }
    }
  },
  "x-parser-spec-parsed": true,
  "x-parser-api-version": 3,
  "x-parser-spec-stringified": true
};
    const config = {"show":{"sidebar":false},"sidebar":{"showOperations":"byDefault"},"showOperations":false};
    const appRoot = document.getElementById('root');
    AsyncApiStandalone.render(
        { schema, config, }, appRoot
    );
  