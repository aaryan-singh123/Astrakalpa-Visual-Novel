# Character models (Aariv & Lipika)

Put the finished files here:

```
assets/models/aariv.glb
assets/models/lipika.glb
```

When these files exist and the game is served over http (`start-windows.bat` or `start-mac-linux.sh`), the game loads them automatically. Otherwise it uses its built-in figures. The main menu shows which source is active at the bottom, e.g. `Aariv: GLB (13 clips)`.

## Recommended pipeline (from reference photos to game)

1. **Create the 3D likeness from your photos.** Use a front photo, plus side photos if your tool accepts them. Any of these tools works:
   * an image-to-3D character generator, such as Meshy, Tripo, Rodin or Avaturn
   * Character Creator with Headshot, or MetaHuman, then export as FBX
   * a 3D artist sculpting in Blender from the references

   Keep the exact hairstyle, clothing colours, footwear and accessories from the photos.
2. **Rig it.** Upload the FBX/OBJ to Mixamo, which auto-rigs it with standard `mixamorig:` bone names, or use Rigify in Blender.
3. **Animations (optional).** From Mixamo, download *Idle, Running, Fast Run, Jump, Hard Landing, Running Slide, Swimming, Jump To Hang, Hanging Idle, Braced Hang Hop, Falling Idle, Hit Reaction* and *Victory* as "FBX, without skin", all on the same character.
4. **In Blender** with the **Temple Escape** add-on (`blender/temple_escape_tools.zip`):
   1. Import the rigged character and the animation FBXs.
   2. Click **Normalise Character**.
   3. Click **Rename Imported Animations**. This maps Mixamo names to the game's clip names.
   4. Click **Generate Missing Animations** to fill any clip you didn't download.
   5. Click **Optimise for Low-End PCs**. The default budget is 24k triangles and 1024 px textures.
   6. Click **Validate**, then **Export GLB to Game** with *Game folder* set to this project's root.

## Clip names the game uses

`idle, run, sprint, jump, land, slide, dive, ropeGrab, ropeSwing, ropeTransfer, fall, hit, victory`

Matching is case-insensitive and fuzzy: for example `Run`, `running` or `Armature|run` all count as `run`. If a clip is missing, the closest available one is used instead (for example `sprint` → `run` played faster).

## Budget for i3/i5 integrated graphics

* 15–30k triangles per character
* at most 4 materials
* textures of 1024 px or less, jpg/png/webp
* one skinned mesh is best
* Draco compression is optional. The game uses the standard GLTFLoader without a Draco decoder, so export without Draco.
