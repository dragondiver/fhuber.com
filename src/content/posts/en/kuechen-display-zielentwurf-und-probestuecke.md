---
title: "Kitchen display: target design settled, test pieces for the camera printed"
description: "On 22 November the look of the case was settled. Since then the mount for the camera has been taking shape as a test piece in build123d, in five versions up to 28 November."
date: 2026-11-28
project: kuechen-display
---

On 22 November I settled the look of the case: draft O with the wooden shell, the 8-inch display and a scale above the knobs. What I said about it was: “Darüber müssen wir dann nicht nochmals reden, nur wenn die Maße nicht passen.” We do not need to talk about that again, only if the dimensions do not fit.

![The case eight times on a light blue background, turned all the way round: at the front a white frame around the screen with two knobs, sides and back in light wood with round speaker grilles and ventilation slots](../de/kuechen-display-zielentwurf-und-probestuecke-zielentwurf.jpg "The target design from eight directions, from the rotatable model on the project page.")

![Four straight views of the case side by side: from the front, from the side, from behind and from above](../de/kuechen-display-zielentwurf-und-probestuecke-ansichten.jpg "Front, side, back, top.")

Three days earlier Claude had drawn a first attempt in code CAD, an angular wedge that drifted away from the approved draft. It has been dropped.

The Blender script of draft O is only a shell for rendering. Parts that have to fit are now made in build123d, a CAD library for Python. For the test piece a script renders the part as a picture before printing, so that a mistake already shows up there.

It started with the tightest spot, the camera at the top of the front.

![The camera from the side against a bright surface: a small green circuit board, on it a narrow black base, a wider silver housing and the black lens barrel on top](../de/kuechen-display-zielentwurf-und-probestuecke-foto-kamera.jpg "schmal: The camera from the side: board, base, silver housing, lens barrel.")

| Dimension | measured | drawing |
|---|---|---|
| Lens centre to connector edge | 9.3 mm | 9.46 mm |
| Lens centre to opposite edge | 14.5 mm | 14.4 mm |
| Front of board to front of lens | 8.2 mm | 8.3 mm |
| Lens barrel, diameter | 7.1 mm | 6.95 mm |
| Glass thickness of the display at the edge, with protective film | 1.5 to 1.6 mm | 1.1 mm |

The position of the lens matches the drawing, the glass is thicker. In the first measurement on 22 November the lens centre was only estimated and was 0.7 mm off, and I measured again on the 25th. What the calculation had missed was how the camera is built: under the silver housing sits a black base, and from the board to the top of the housing it is 5.5 mm. The camera also sits at a slight angle on its board. A calculation with a few tenths of clearance is no basis under those conditions. It takes a test print with the real display and the real camera.

The test piece is the upper middle of the front with the glass step and the roof. In the first version the camera could not be inserted. The walls reached up to the board, which carries other components next to the camera. In the second the silver housing rests on the front plate.

![The black printed test piece from above with the green camera board lying in it, a knurled metal pin on top of the board and the display's orange ribbon cable behind](../de/kuechen-display-zielentwurf-und-probestuecke-foto-probe-oben.jpg "schmal: The second version on 25 November with the camera inserted. The metal pin weighs it down so it does not slip out of the mount.")

![The test piece from the side as a black angle, with the camera board on it and the metal pin on top, and the edge of the display to the right](../de/kuechen-display-zielentwurf-und-probestuecke-foto-probe-seite.jpg "From the side: the test piece as an angle, the camera and the edge of the display.")

The third version from 25 November has two posts with M2 screws, and in it the camera still sits rotated. The fourth from the 27th has four posts and the camera mounted the normal way. It was printed on 28 November. With it the camera picture was blurred, and one post broke off when a screw was taken out. Held freely in the hand, the camera focused. The hole or the seat around the hole was holding the lens. The fifth version from the same day has a larger hole, a relief cut behind it and conical posts. It has been printed, and the test with the camera is still to come.

![The printed black test piece lying on a light surface: a plate with an upright wall, in the middle a round hole in a square frame, with four short posts with wide feet around it](../de/kuechen-display-zielentwurf-und-probestuecke-foto-fuenfte.jpg "schmal: The fifth version, printed on 28 November.")

![Four renders of the test piece on a white background: a section through the middle with camera and glass, the view from inside with the green camera board, the part alone with four posts around a round hole, and the smooth front with the hole for the lens](../de/kuechen-display-zielentwurf-und-probestuecke-probe-render.jpg "The fifth version in CAD: section, from inside with the camera, the part alone, from the front.")

On 27 November the mounting position changed too. The plan had been to mount the camera rotated, so that the outside of the case stays as in the target design. But the display stands about 30 cm to the right of the hob. Someone standing at the middle of the hob is 41 degrees off to the side. Rotated, the camera sees 33.5 degrees to each side, mounted normally 51 degrees. It now sits the normal way, and the roof is 2 mm higher.

![Diagram from above: two fans spread out from the camera, a narrow one with 33.5 degrees each side and a wide one with 51 degrees each side, plus two lines at 41 and 54 degrees to the left for the middle of the hob and its left end](../de/kuechen-display-zielentwurf-und-probestuecke-sichtfeld-en.png "schmal: The camera's field of view in both mounting positions.")

![Two renders of the case side by side, 143 mm high on the left and 145 mm high on the right; the difference is barely visible](../de/kuechen-display-zielentwurf-und-probestuecke-dach.jpg "On the left the case at 143 mm height, on the right at 145 mm.")

The microphone bar is still open. Its socket and cable sit on the component side, and that way it does not fit into the 4 mm thick top of the draft.
