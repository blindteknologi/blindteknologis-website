from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image

src = Path(r"C:\Users\neslo\.cursor\projects\c-TekBox-blindteknologis-website\assets\c__Users_neslo_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_blindteklogo_-_Copy-003b7dec-9031-43bd-bd85-18465e00c089.png")
out = Path(r"C:\TekBox\blindteknologis-website\public\logo.png")

img = Image.open(src).convert("RGBA")
arr = np.array(img, dtype=np.uint8)
h, w = arr.shape[:2]

corners = np.array([arr[0,0,:3], arr[0,w-1,:3], arr[h-1,0,:3], arr[h-1,w-1,:3], arr[0,w//2,:3], arr[h//2,0,:3]], dtype=np.float32)
bg = corners.mean(axis=0)
rgb = arr[:,:,:3].astype(np.float32)
dist = np.sqrt(((rgb - bg) ** 2).sum(axis=2))

tol = 22.0
fringe_max = 55.0
visited = np.zeros((h, w), dtype=bool)
bg_mask = np.zeros((h, w), dtype=bool)
q = deque()

def try_seed(y, x):
    if 0 <= y < h and 0 <= x < w and not visited[y, x] and dist[y, x] <= tol:
        visited[y, x] = True
        bg_mask[y, x] = True
        q.append((y, x))

for x in range(w):
    try_seed(0, x); try_seed(h-1, x)
for y in range(h):
    try_seed(y, 0); try_seed(y, w-1)

while q:
    y, x = q.popleft()
    for ny, nx in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
        if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and dist[ny, nx] <= tol:
            visited[ny, nx] = True
            bg_mask[ny, nx] = True
            q.append((ny, nx))

alpha = arr[:, :, 3].astype(np.float32)
alpha[bg_mask] = 0
fringe = (dist > tol) & (dist < fringe_max) & (~bg_mask)
ramp = np.clip((dist - tol) / (fringe_max - tol), 0, 1)
alpha[fringe] = np.minimum(alpha[fringe], ramp[fringe] * 255)
alpha[dist >= fringe_max] = 255
arr[:, :, 3] = alpha.astype(np.uint8)
result = Image.fromarray(arr, "RGBA")
bbox = result.getbbox()
if bbox:
    result = result.crop(bbox)
result.save(out, optimize=True)
print("Saved", out, result.size)
