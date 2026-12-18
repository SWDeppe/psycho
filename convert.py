from pathlib import Path
from sys import argv
from PIL import Image
import os

files = [file for file in Path(argv[1]).rglob("*.jpg")]
files += [file for file in Path(argv[1]).rglob("*.jpeg")]
files += [file for file in Path(argv[1]).rglob("*.webp")]
files += [file for file in Path(argv[1]).rglob("*.png")]
print(files)
for file in files:
    if str(file).endswith(".svg") or not file.is_file():
        continue
    image = Image.open(file)
    image.convert("RGB")
    as_str = str(file).split(".")
    as_str = as_str[0].split('/')
    print(str(argv[2] + as_str[-1] + '.webp'))
    image.save(str(argv[2] + as_str[-1] + '.webp'), 'webp')
