now i have created 5 more routes see:

1. Upload Asset Route: POST /api/v1/projects/:projectId/assets

For Example: We made a request on: `http://localhost:3000/api/v1/projects/6b32577b35442e64b499fff3/assets`

We also send the file also in the request body as form-data with the key 'file'. It can be a image, audio, video
We get Response like this:

```
{
    "success": true,
    "message": "Asset Added!",
    "project": {
        "resolution": {
            "width": 1920,
            "height": 1080
        },
        "_id": "6b32577b35442e64b499fff3",
        "name": "Utkarsh Vemra",
        "userId": "6b2d3ddf6d009d45fb09aea3",
        "fps": 30,
        "aspectRatio": "16:9",
        "thumbnail": "http://localhost:3000/default_project_image.png",
        "duration": 60,
        "assets": [
            {
                "originalName": "ed3e1dac23bd738106af961a371b1ebf.jpg",
                "type": "image",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/image/upload/v1798461362/wn0ooj1p4egzfr0rlfct.jpg",
                "publicId": "wn0ooj1p4egzfr0rlfct",
                "mimeType": "image/jpeg",
                "fileSize": 65049,
                "width": 568,
                "height": 1136,
                "_id": "6b3257b335442e64b49a000d"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for ed.mp3",
                "type": "audio",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525332/dn9ckpjbatvlsnutcegu.mp3",
                "publicId": "dn9ckpjbatvlsnutcegu",
                "mimeType": "audio/mpeg",
                "fileSize": 692690,
                "duration": 44.210794,
                "_id": "6b335193648b85f13caad3b7"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for editing #rawfootagelab_720p.mp4",
                "type": "video",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525342/x03nhu2vsoqvnqqpgfad.mp4",
                "publicId": "x03nhu2vsoqvnqqpgfad",
                "mimeType": "video/mp4",
                "fileSize": 9292000,
                "duration": 44.210794,
                "sourceFps": 25,
                "width": 1280,
                "height": 720,
                "_id": "6b33519d648b85f13caad3bf"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for editing #rawfootagelab_720p.mp4",
                "type": "video",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798882543/g3srg7b2aehkg1jtypkz.mp4",
                "publicId": "g3srg7b2aehkg1jtypkz",
                "mimeType": "video/mp4",
                "fileSize": 9292000,
                "duration": 44.210794,
                "sourceFps": 25,
                "width": 1280,
                "height": 720,
                "_id": "6b38c4e6e249a21a2896e540"
            }
        ],
        "tracks": [
            {
                "_id": "6b32577b35442e64b499fff4",
                "name": "Text",
                "type": "text",
                "order": 5,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff5",
                "name": "Graphics",
                "type": "graphics",
                "order": 4,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff6",
                "name": "Video 2",
                "type": "video",
                "order": 3,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff7",
                "name": "Video 1",
                "type": "video",
                "order": 2,
                "clips": [
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 0,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7cf8037c10ede5256e7"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 20,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7a68037c10ede5256d2"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 40,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c8238037c10ede5256fd"
                    }
                ]
            },
            {
                "_id": "6b32577b35442e64b499fff8",
                "name": "Audio",
                "type": "audio",
                "order": 1,
                "clips": []
            }
        ],
        "createdAt": "2026-12-28T12:35:07.184Z",
        "updatedAt": "2027-01-02T09:35:34.977Z",
        "__v": 24
    }
}
```

2. Delete Asset Route: DELETE /api/v1/projects/:projectId/assets/:assetId

For Example: We made a request on `http://localhost:3000/api/v1/projects/6b32577b35442e64b499fff3/assets/6b38c4e6e249a21a2896e540`

In ths API we do not need to send anything in the request body.
We get Response like this:
```
{
    "success": true,
    "message": "Asset Deleted!",
    "project": {
        "resolution": {
            "width": 1920,
            "height": 1080
        },
        "_id": "6b32577b35442e64b499fff3",
        "name": "Utkarsh Vemra",
        "userId": "6b2d3ddf6d009d45fb09aea3",
        "fps": 30,
        "aspectRatio": "16:9",
        "thumbnail": "http://localhost:3000/default_project_image.png",
        "duration": 60,
        "assets": [
            {
                "originalName": "ed3e1dac23bd738106af961a371b1ebf.jpg",
                "type": "image",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/image/upload/v1798461362/wn0ooj1p4egzfr0rlfct.jpg",
                "publicId": "wn0ooj1p4egzfr0rlfct",
                "mimeType": "image/jpeg",
                "fileSize": 65049,
                "width": 568,
                "height": 1136,
                "_id": "6b3257b335442e64b49a000d"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for ed.mp3",
                "type": "audio",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525332/dn9ckpjbatvlsnutcegu.mp3",
                "publicId": "dn9ckpjbatvlsnutcegu",
                "mimeType": "audio/mpeg",
                "fileSize": 692690,
                "duration": 44.210794,
                "_id": "6b335193648b85f13caad3b7"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for editing #rawfootagelab_720p.mp4",
                "type": "video",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525342/x03nhu2vsoqvnqqpgfad.mp4",
                "publicId": "x03nhu2vsoqvnqqpgfad",
                "mimeType": "video/mp4",
                "fileSize": 9292000,
                "duration": 44.210794,
                "sourceFps": 25,
                "width": 1280,
                "height": 720,
                "_id": "6b33519d648b85f13caad3bf"
            }
        ],
        "tracks": [
            {
                "_id": "6b32577b35442e64b499fff4",
                "name": "Text",
                "type": "text",
                "order": 5,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff5",
                "name": "Graphics",
                "type": "graphics",
                "order": 4,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff6",
                "name": "Video 2",
                "type": "video",
                "order": 3,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff7",
                "name": "Video 1",
                "type": "video",
                "order": 2,
                "clips": [
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 0,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7cf8037c10ede5256e7"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 20,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7a68037c10ede5256d2"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 40,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c8238037c10ede5256fd"
                    }
                ]
            },
            {
                "_id": "6b32577b35442e64b499fff8",
                "name": "Audio",
                "type": "audio",
                "order": 1,
                "clips": []
            }
        ],
        "createdAt": "2026-12-28T12:35:07.184Z",
        "updatedAt": "2027-01-02T09:41:27.801Z",
        "__v": 25
    }
}
```

3. Create Clip Route: POST /api/v1/projects/:projectId/tracks/:trackId/clips

For Example: We made a request on `http://localhost:3000/api/v1/projects/6b32577b35442e64b499fff3/tracks/6b32577b35442e64b499fff7/clips`

We also send request body like this:

```
{
    "kind": "media",
    "assetId": "6b33519d648b85f13caad3bf",
    "timelineStart": 20,
    "transform": {
        "x": 0,
        "y": 0,
        "width": 100,
        "height": 100
    },
    "sourceStart": 2,
    "sourceEnd": 22,
    "playbackRate": 1
}
```

We get Response like this:

```
{
    "success": true,
    "message": "Clip created successfully!",
    "data": {
        "clip": {
            "assetId": "6b33519d648b85f13caad3bf",
            "kind": "media",
            "duration": 20,
            "transform": {
                "x": 0,
                "y": 0,
                "width": 100,
                "height": 100,
                "rotation": 0,
                "opacity": 1
            },
            "background": {
                "enabled": false,
                "color": "#000000",
                "opacity": 1,
                "padding": 0,
                "borderRadius": 0
            },
            "timelineStart": 60,
            "sourceStart": 2,
            "sourceEnd": 22,
            "playbackRate": 1,
            "_id": "6b38c6a4e249a21a2896e558"
        }
    }
}
```

4. Update Clip Route: PATCH /:projectId/tracks/:trackId/clips/:clipId

For Example: We made a request on: `http://localhost:3000/api/v1/projects/6b32577b35442e64b499fff3/tracks/6b32577b35442e64b499fff7/clips/6b37c7cf8037c10ede5256e7`

We send something like this in the request body:
```
{
    "timelineStart": 0
}
```

We get something like this in the response body:

```
{
    "success": true,
    "message": "Clip updated successfully!",
    "project": {
        "resolution": {
            "width": 1920,
            "height": 1080
        },
        "_id": "6b32577b35442e64b499fff3",
        "name": "Utkarsh Vemra",
        "userId": "6b2d3ddf6d009d45fb09aea3",
        "fps": 30,
        "aspectRatio": "16:9",
        "thumbnail": "http://localhost:3000/default_project_image.png",
        "duration": 80,
        "assets": [
            {
                "originalName": "ed3e1dac23bd738106af961a371b1ebf.jpg",
                "type": "image",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/image/upload/v1798461362/wn0ooj1p4egzfr0rlfct.jpg",
                "publicId": "wn0ooj1p4egzfr0rlfct",
                "mimeType": "image/jpeg",
                "fileSize": 65049,
                "width": 568,
                "height": 1136,
                "_id": "6b3257b335442e64b49a000d"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for ed.mp3",
                "type": "audio",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525332/dn9ckpjbatvlsnutcegu.mp3",
                "publicId": "dn9ckpjbatvlsnutcegu",
                "mimeType": "audio/mpeg",
                "fileSize": 692690,
                "duration": 44.210794,
                "_id": "6b335193648b85f13caad3b7"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for editing #rawfootagelab_720p.mp4",
                "type": "video",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525342/x03nhu2vsoqvnqqpgfad.mp4",
                "publicId": "x03nhu2vsoqvnqqpgfad",
                "mimeType": "video/mp4",
                "fileSize": 9292000,
                "duration": 44.210794,
                "sourceFps": 25,
                "width": 1280,
                "height": 720,
                "_id": "6b33519d648b85f13caad3bf"
            }
        ],
        "tracks": [
            {
                "_id": "6b32577b35442e64b499fff4",
                "name": "Text",
                "type": "text",
                "order": 5,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff5",
                "name": "Graphics",
                "type": "graphics",
                "order": 4,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff6",
                "name": "Video 2",
                "type": "video",
                "order": 3,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff7",
                "name": "Video 1",
                "type": "video",
                "order": 2,
                "clips": [
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 0,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7cf8037c10ede5256e7"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 20,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7a68037c10ede5256d2"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 40,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c8238037c10ede5256fd"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 60,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b38c6a4e249a21a2896e558"
                    }
                ]
            },
            {
                "_id": "6b32577b35442e64b499fff8",
                "name": "Audio",
                "type": "audio",
                "order": 1,
                "clips": []
            }
        ],
        "createdAt": "2026-12-28T12:35:07.184Z",
        "updatedAt": "2027-01-02T09:46:00.795Z",
        "__v": 27
    }
}
```

5. Delete Clip Route: DELETE /:projectId/tracks/:trackId/clips/:clipId

For Example: We made a request on: `http://localhost:3000/api/v1/projects/6b32577b35442e64b499fff3/tracks/6b32577b35442e64b499fff7/clips/6b37c8238037c10ede5256fd`

We do not need to send any body in this API

We get response like this:
```
{
    "success": true,
    "message": "Clip deleted successfully!",
    "project": {
        "resolution": {
            "width": 1920,
            "height": 1080
        },
        "_id": "6b32577b35442e64b499fff3",
        "name": "Utkarsh Vemra",
        "userId": "6b2d3ddf6d009d45fb09aea3",
        "fps": 30,
        "aspectRatio": "16:9",
        "thumbnail": "http://localhost:3000/default_project_image.png",
        "duration": 60,
        "assets": [
            {
                "originalName": "ed3e1dac23bd738106af961a371b1ebf.jpg",
                "type": "image",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/image/upload/v1798461362/wn0ooj1p4egzfr0rlfct.jpg",
                "publicId": "wn0ooj1p4egzfr0rlfct",
                "mimeType": "image/jpeg",
                "fileSize": 65049,
                "width": 568,
                "height": 1136,
                "_id": "6b3257b335442e64b49a000d"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for ed.mp3",
                "type": "audio",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525332/dn9ckpjbatvlsnutcegu.mp3",
                "publicId": "dn9ckpjbatvlsnutcegu",
                "mimeType": "audio/mpeg",
                "fileSize": 692690,
                "duration": 44.210794,
                "_id": "6b335193648b85f13caad3b7"
            },
            {
                "originalName": "Raw Footage for Editing Practice _ Raw Video for editing _ Unedited Video for editing #rawfootagelab_720p.mp4",
                "type": "video",
                "fileUrl": "https://res.cloudinary.com/cv9vnnau/video/upload/v1798525342/x03nhu2vsoqvnqqpgfad.mp4",
                "publicId": "x03nhu2vsoqvnqqpgfad",
                "mimeType": "video/mp4",
                "fileSize": 9292000,
                "duration": 44.210794,
                "sourceFps": 25,
                "width": 1280,
                "height": 720,
                "_id": "6b33519d648b85f13caad3bf"
            }
        ],
        "tracks": [
            {
                "_id": "6b32577b35442e64b499fff4",
                "name": "Text",
                "type": "text",
                "order": 5,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff5",
                "name": "Graphics",
                "type": "graphics",
                "order": 4,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff6",
                "name": "Video 2",
                "type": "video",
                "order": 3,
                "clips": []
            },
            {
                "_id": "6b32577b35442e64b499fff7",
                "name": "Video 1",
                "type": "video",
                "order": 2,
                "clips": [
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 0,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7cf8037c10ede5256e7"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 20,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b37c7a68037c10ede5256d2"
                    },
                    {
                        "transform": {
                            "x": 0,
                            "y": 0,
                            "width": 100,
                            "height": 100,
                            "rotation": 0,
                            "opacity": 1
                        },
                        "background": {
                            "enabled": false,
                            "color": "#000000",
                            "opacity": 1,
                            "padding": 0,
                            "borderRadius": 0
                        },
                        "assetId": "6b33519d648b85f13caad3bf",
                        "kind": "media",
                        "duration": 20,
                        "timelineStart": 40,
                        "sourceStart": 2,
                        "sourceEnd": 22,
                        "playbackRate": 1,
                        "_id": "6b38c6a4e249a21a2896e558"
                    }
                ]
            },
            {
                "_id": "6b32577b35442e64b499fff8",
                "name": "Audio",
                "type": "audio",
                "order": 1,
                "clips": []
            }
        ],
        "createdAt": "2026-12-28T12:35:07.184Z",
        "updatedAt": "2027-01-02T09:47:28.786Z",
        "__v": 28
    }
}
```


This is the Clip Schema:
```
import mongoose from "mongoose";

const clipSchema = new mongoose.Schema({
  assetId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  kind: {
    type: String,
    enum: ["media", "text"],
    required: true,
  },
  content: {
    type: String,
    trim: true,
  },
  duration: {
    type: Number,
    min: 0,
  },
  transform: {
    x: Number,
    y: Number,
    width: {
      type: Number,
      min: 1,
    },
    height: {
      type: Number,
      min: 1,
    },
    rotation: {
      type: Number,
      default: 0,
    },
    opacity: {
      type: Number,
      min: 0,
      max: 1,
      default: 1,
    },
  },
  background: {
    enabled: {
      type: Boolean,
      default: false,
    },
    color: {
      type: String,
      default: "#000000",
    },
    opacity: {
      type: Number,
      min: 0,
      max: 1,
      default: 1,
    },
    padding: {
      type: Number,
      min: 0,
      default: 0,
    },
    borderRadius: {
      type: Number,
      min: 0,
      default: 0,
    },
  },
  style: {
    fontFamily: {
      type: String,
      trim: true,
    },
    fontSize: {
      type: Number,
      min: Number.MIN_VALUE,
    },
    fontWeight: {
      type: String,
      trim: true,
    },
    fontStyle: {
      type: String,
      trim: true,
    },
    color: {
      type: String,
      trim: true,
    },
    textAlign: {
      type: String,
      trim: true,
    },
    lineHeight: {
      type: Number,
      min: Number.MIN_VALUE,
    },
    letterSpacing: {
      type: Number,
    },
    textDecoration: {
      type: String,
      trim: true,
    },
    textTransform: {
      type: String,
      trim: true,
    },
  },
  timelineStart: {
    type: Number,
    required: true,
    min: 0,
  },

  sourceStart: {
    type: Number,
    default: 0,
    min: 0,
  },

  sourceEnd: {
    type: Number,
    min: 0,
  },

  playbackRate: {
    type: Number,
    default: 1,
    min: 0.1,
    max: 16,
  },
});

export default clipSchema;

```

This is the Asset Schema:
```
import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
  originalName: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ["video", "audio", "image"],
    required: true,
  },
  fileUrl: {
    type: String,
    required: true,
  },
  publicId: {
    type: String,
    required: true,
  },
  mimeType: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number,
    min: 0,
  },
  duration: {
    type: Number,
    min: 0,
  },
  sourceFps: {
    type: Number,
    min: 0,
  },
  width: {
    type: Number,
    min: 1,
  },
  height: {
    type: Number,
    min: 1,
  },

  // Optional preview image
  thumbnail: String,
});

export default assetSchema;
```
