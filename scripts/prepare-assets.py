import json
import re
import shutil
import zipfile
from pathlib import Path

from PIL import Image
from psd_tools import PSDImage

ROOT = Path(__file__).resolve().parents[2]
APP = ROOT / "houtai"
PUBLIC = APP / "public" / "site-assets"

ARCHIVES = {
    "company": ROOT / "公司图片视频材料.zip",
    "motorcycle_psd": ROOT / "摩托车透明图层PSD.zip",
    "parts": ROOT / "摩托车配件.zip",
    "hongling": ROOT / "红菱图片.zip",
}


def ensure(path: Path):
    path.mkdir(parents=True, exist_ok=True)
    return path


def slugify(value: str) -> str:
    value = value.lower().replace("&", " and ")
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-")


def save_image(image: Image.Image, dest: Path, max_size=(1500, 1100), background=(255, 255, 255)):
    image = image.convert("RGBA")
    if image.width > max_size[0] or image.height > max_size[1]:
      image.thumbnail(max_size, Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", image.size, background)
    canvas.paste(image, mask=image.getchannel("A"))
    ensure(dest.parent)
    canvas.save(dest, "JPEG", quality=84, optimize=True)


def extract_zip_image(zip_path: Path, entry_name: str, dest: Path, max_size=(1600, 1100)):
    with zipfile.ZipFile(zip_path) as zf:
        with zf.open(entry_name) as fp:
            image = Image.open(fp)
            save_image(image, dest, max_size=max_size)


def extract_zip_file(zip_path: Path, entry_name: str, dest: Path):
    ensure(dest.parent)
    with zipfile.ZipFile(zip_path) as zf:
        with zf.open(entry_name) as src, dest.open("wb") as out:
            shutil.copyfileobj(src, out)


def parse_part_category(folder: str):
    if folder.startswith("01"):
        return {
            "slug": "engine-parts",
            "name": "Motorcycle Engines & Parts",
            "description": "Engine assemblies, cylinder head parts, piston kits, crank shafts, clutch and transmission internals.",
        }
    if folder.startswith("02"):
        return {
            "slug": "transmission-drive",
            "name": "Transmission, Frame & Drive",
            "description": "Drive chain, sprockets, rims, tires, absorbers, frame and daily replacement chassis parts.",
        }
    if folder.startswith("03"):
        return {
            "slug": "control-electrical",
            "name": "Control & Electrical",
            "description": "Switches, wiring harness, lamps, regulators, batteries, meters, brake and control cables.",
        }
    return {
        "slug": "general-accessories",
        "name": "General Components & Accessories",
        "description": "Mirrors, saddles, tanks, side covers, lock sets, filters, tools and general accessory items.",
    }


def collect_parts():
    parts_dir = ensure(PUBLIC / "parts")
    categories = {}
    products = []
    with zipfile.ZipFile(ARCHIVES["parts"]) as zf:
        entries = [item for item in zf.infolist() if not item.is_dir() and item.filename.lower().endswith((".jpg", ".jpeg", ".png"))]
        for entry in entries:
            folder = entry.filename.split("/")[1]
            category = parse_part_category(folder)
            categories[category["slug"]] = category
            original = Path(entry.filename).stem
            name = re.sub(r"^\d+\s*", "", original).replace("-", " ").replace("_", " ").strip()
            if not name:
                continue
            slug = slugify(name)
            dest = parts_dir / category["slug"] / f"{slug}.jpg"
            extract_zip_image(ARCHIVES["parts"], entry.filename, dest, max_size=(900, 900))
            products.append({
                "type": "part",
                "name": " ".join(word.capitalize() for word in name.split()),
                "slug": f"part-{slug}",
                "categorySlug": category["slug"],
                "image": f"/site-assets/parts/{category['slug']}/{slug}.jpg",
                "price": "",
                "size": "Common motorcycle fitment",
                "featured": len(products) < 16,
                "shortDescription": f"{name.title()} for motorcycle repair, wholesale stock, and after-sales replacement.",
            })
    return list(categories.values()), products


def collect_motorcycles():
    moto_dir = ensure(PUBLIC / "motorcycles")
    products = []
    temp_dir = ensure(APP / ".asset-tmp" / "psd")
    with zipfile.ZipFile(ARCHIVES["motorcycle_psd"]) as zf:
        for entry in sorted(zf.infolist(), key=lambda item: item.filename):
            if entry.is_dir() or not entry.filename.lower().endswith(".psd"):
                continue
            model = Path(entry.filename).stem.upper()
            temp_psd = temp_dir / Path(entry.filename).name
            with zf.open(entry) as src, temp_psd.open("wb") as out:
                shutil.copyfileobj(src, out)
            psd = PSDImage.open(temp_psd)
            image = psd.composite()
            dest = moto_dir / f"{slugify(model)}.jpg"
            save_image(image, dest, max_size=(1500, 950), background=(248, 250, 252))
            cc_match = re.search(r"(\d{3})", model)
            cc = f"{cc_match.group(1)}cc" if cc_match else "Motorcycle"
            products.append({
                "type": "motorcycle",
                "name": f"HONLG {model}",
                "slug": f"motorcycle-{slugify(model)}",
                "categorySlug": "motorcycles",
                "image": f"/site-assets/motorcycles/{slugify(model)}.jpg",
                "price": "",
                "size": cc,
                "featured": len(products) < 8,
                "shortDescription": f"{model} motorcycle model for distributors, assembly partners, fleet buyers, and retail inquiries.",
            })
    shutil.rmtree(temp_dir, ignore_errors=True)
    return products


def collect_company_media():
    company_dir = ensure(PUBLIC / "company")
    video_dir = ensure(PUBLIC / "videos")
    gallery = [
        ("hongling-hero.jpg", ARCHIVES["hongling"], "红菱图片/DJI_20260421140422_0799_D.JPG", "factory aerial"),
        ("hongling-yard.jpg", ARCHIVES["hongling"], "红菱图片/DJI_20260421141154_0820_D.JPG", "factory yard"),
        ("hongling-building.jpg", ARCHIVES["hongling"], "红菱图片/DJI_20260425091321_0844_D.JPG", "factory building"),
        ("warehouse-1.jpg", ARCHIVES["company"], "三铃东非组装厂（图片）/仓储&物流/IMG_4919.JPG", "warehouse"),
        ("warehouse-2.jpg", ARCHIVES["company"], "三铃东非组装厂（图片）/仓储&物流/IMG_7923.JPG", "warehouse loading"),
        ("assembly-1.jpg", ARCHIVES["company"], "三铃东非组装厂（图片）/生产&质检/IMG_7903.JPG", "assembly line"),
        ("assembly-2.jpg", ARCHIVES["company"], "三铃东非组装厂（图片）/生产&质检/IMG_7889.JPG", "quality inspection"),
        ("africa-start.jpg", ARCHIVES["company"], "回忆历程照片/非洲公司起步阶段/2006年黑人卸货柜.JPG", "early africa unloading"),
        ("africa-factory.jpg", ARCHIVES["company"], "回忆历程照片/非洲公司发展第一阶段买地盖厂房/宏铃工厂鸟瞰图.JPG", "africa factory aerial"),
        ("partner-meeting.jpg", ARCHIVES["company"], "回忆历程照片/与国内合作伙伴探讨产品研发与市场开发/IMG_7655.JPG", "partner development"),
        ("visit-guest.jpg", ARCHIVES["company"], "回忆历程照片/接待来宾的参观指导/IMG_9472.JPG", "guest visit"),
        ("market-team.jpg", ARCHIVES["company"], "回忆历程照片/五洲公司发展阶段/微信图片_20200815193657.jpg", "market development"),
    ]
    gallery_items = []
    for filename, archive, entry, title in gallery:
        dest = company_dir / filename
        extract_zip_image(archive, entry, dest, max_size=(1600, 1000))
        gallery_items.append({"title": title.title(), "src": f"/site-assets/company/{filename}"})

    videos = [
        ("factory-video.mp4", "工厂视频/29b616ab7f20db1cbe3ea3179736295e.mp4", "Factory production overview"),
        ("market-visit.mp4", "市场考察视频/WeChat_20221228090609.mp4", "Market research and field visit"),
        ("promo-activity.mp4", "网点宣传活动视频/小黄下乡组织宣传活动.mp4", "Dealer promotion activity"),
        ("honlg-250gy.mp4", "网点宣传活动视频/HONLG250GY/04166c7748857884817a749f4354b1b1.mp4", "HONLG 250GY field promotion"),
        ("honlg-125-8.mp4", "网点宣传活动视频/HONLG125-8横空出击/73915c4e2d22514cc0fa34b38d2c7b79.mp4", "HONLG 125-8 promotion"),
        ("promo-film.mp4", "网点宣传活动视频/宣传片.mp4", "Brand promotion film"),
    ]
    video_items = []
    for filename, entry, title in videos:
        extract_zip_file(ARCHIVES["company"], entry, video_dir / filename)
        video_items.append({"title": title, "src": f"/site-assets/videos/{filename}"})

    return gallery_items, video_items


def main():
    ensure(PUBLIC)
    categories, part_products = collect_parts()
    motorcycle_products = collect_motorcycles()
    gallery, videos = collect_company_media()

    data = {
        "categories": [
            {
                "slug": "motorcycles",
                "name": "Motorcycles",
                "description": "Complete HONLG motorcycle models for distributors, fleet buyers, and assembly partners.",
                "image": motorcycle_products[0]["image"] if motorcycle_products else "/site-assets/company/hongling-hero.jpg",
            },
            *[
                {
                    **category,
                    "image": next((item["image"] for item in part_products if item["categorySlug"] == category["slug"]), "/site-assets/company/warehouse-1.jpg"),
                }
                for category in categories
            ],
        ],
        "products": motorcycle_products + part_products,
        "gallery": gallery,
        "videos": videos,
    }

    data_path = APP / "prisma" / "site-data.generated.json"
    data_path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Prepared {len(motorcycle_products)} motorcycles, {len(part_products)} parts, {len(gallery)} gallery images, {len(videos)} videos.")


if __name__ == "__main__":
    main()
