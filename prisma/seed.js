const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const siteData = require("./site-data.generated.json");

const prisma = new PrismaClient();

const legacyRetailPrices = new Map([
  ["Headlight Guard", "18.00"],
  ["Front Rim", "32.00"],
  ["Front Chain Wheel", "9.50"],
  ["Rear Tire", "38.00"],
  ["Chain", "14.00"],
  ["Front Absorber", "46.00"],
  ["Rear Absorber", "28.00"],
  ["Handle Bar", "21.00"],
  ["Throttle Grip", "6.50"],
  ["Kickstarter", "12.00"],
]);

const companyProfile = {
  name: "Fuzhou Walton Import & Export Co., Ltd.",
  email: "sales@walton-moto.com",
  phone: "+86 0000 0000 0000",
  whatsapp: "+86 0000 0000 0000",
  address: "Fuzhou, Fujian, China / East Africa service network",
};

function uniqueSlug(baseSlug, seen, categorySlug) {
  if (!seen.has(baseSlug)) {
    seen.add(baseSlug);
    return baseSlug;
  }

  let candidate = `${baseSlug}-${categorySlug}`;
  let count = 2;
  while (seen.has(candidate)) {
    candidate = `${baseSlug}-${categorySlug}-${count}`;
    count += 1;
  }
  seen.add(candidate);
  return candidate;
}

function categoryText(categorySlug) {
  return siteData.categories.find((category) => category.slug === categorySlug)?.description || "";
}

function productDescription(product) {
  if (product.type === "motorcycle") {
    return [
      `<p>${product.name} is part of Walton's HONLG motorcycle line for distributors, fleet buyers, CKD/OEM cooperation, and retail inquiries.</p>`,
      "<p>The company team has long experience in motorcycle sales, repair service, assembly support, factory sourcing, and overseas market service. Each motorcycle inquiry can be matched with spare parts support, loading planning, and after-sales supply suggestions.</p>",
      "<p>Contact Walton with your target country, expected quantity, preferred package mode, and required technical configuration. The sales team will confirm model details before quotation or order arrangement.</p>",
    ].join("");
  }

  return [
    `<p>${product.name} is supplied for motorcycle repair channels, distributor stock, workshop replacement, and mixed-container export orders.</p>`,
    `<p>${categoryText(product.categorySlug)} Walton focuses on practical CG125, GN125, TVS125, BAJAJ150 and related market-fit parts, with attention to material selection, processing, packaging, model specification, part code, carton quantity, and loading quantity.</p>`,
    "<p>For wholesale orders, send your model, sample photo, quantity, destination, and packaging requirements so the team can confirm fitment and quotation.</p>",
  ].join("");
}

function productSpecs(product) {
  if (product.type === "motorcycle") {
    return [
      "<ul>",
      `<li>Model: ${product.name.replace("HONLG ", "")}</li>`,
      `<li>Engine range: ${product.size}</li>`,
      "<li>Supply mode: wholesale inquiry, CKD/OEM cooperation, distributor order</li>",
      "<li>Recommended buyers: importers, distributors, fleet operators, assembly partners</li>",
      "<li>Support: spare parts matching, loading plan, market configuration discussion</li>",
      "</ul>",
    ].join("");
  }

  return [
    "<ul>",
    `<li>Application: ${product.size || "Common motorcycle fitment"}</li>`,
    `<li>Category: ${siteData.categories.find((category) => category.slug === product.categorySlug)?.name || "Motorcycle parts"}</li>`,
    "<li>Supply mode: retail inquiry, wholesale carton, mixed container</li>",
    "<li>Quality focus: model matching, visual check, packing check, shipment preparation</li>",
    "<li>Fitment confirmation: send model name, part code, sample photo, or market standard</li>",
    "</ul>",
  ].join("");
}

function skuPrice(product) {
  if (product.price) return product.price;
  if (product.type === "part") return legacyRetailPrices.get(product.name) || "";
  return "";
}

function skuName(product) {
  if (product.type === "motorcycle") return `${product.size} configuration inquiry`;
  return product.size || "Standard replacement option";
}

async function main() {
  const password = process.env.ADMIN_SEED_PASSWORD || "Admin@123456";
  await prisma.adminUser.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      passwordHash: await bcrypt.hash(password, 10),
    },
  });

  await prisma.productSkuImage.deleteMany();
  await prisma.productSku.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  for (const [index, category] of siteData.categories.entries()) {
    await prisma.category.create({
      data: {
        name: category.name,
        slug: category.slug,
        imageUrl: category.image,
        sortOrder: index + 1,
      },
    });
  }

  const categoryRows = await prisma.category.findMany();
  const bySlug = new Map(categoryRows.map((category) => [category.slug, category]));
  const seenSlugs = new Set();

  for (const [index, product] of siteData.products.entries()) {
    const category = bySlug.get(product.categorySlug);
    const slug = uniqueSlug(product.slug, seenSlugs, product.categorySlug);
    const price = skuPrice(product);
    const typeLabel = product.type === "motorcycle" ? "Complete motorcycle" : "Motorcycle part";

    await prisma.product.create({
      data: {
        name: product.name,
        slug,
        shortDescription: product.shortDescription,
        description: productDescription(product),
        specs: productSpecs(product),
        formula: typeLabel,
        featured: Boolean(product.featured),
        sortOrder: index + 1,
        categories: category ? { connect: [{ id: category.id }] } : undefined,
        images: {
          create: [{ src: product.image, alt: product.name, sortOrder: 0 }],
        },
        skus: {
          create: [
            {
              name: skuName(product),
              image: product.image,
              price,
              size: product.size || "",
              sortOrder: 0,
              images: {
                create: [{ src: product.image, alt: product.name, sortOrder: 0 }],
              },
            },
          ],
        },
      },
    });
  }

  const siteMedia = [
    { key: "company_name", label: "Company Name", url: companyProfile.name, kind: "text", sortOrder: 1 },
    { key: "company_email", label: "Sales Email", url: companyProfile.email, kind: "text", sortOrder: 2 },
    { key: "company_phone", label: "Phone", url: companyProfile.phone, kind: "text", sortOrder: 3 },
    { key: "company_whatsapp", label: "WhatsApp", url: companyProfile.whatsapp, kind: "text", sortOrder: 4 },
    { key: "company_address", label: "Address", url: companyProfile.address, kind: "text", sortOrder: 5 },
    { key: "hero_image", label: "Homepage Hero Image", url: "/site-assets/company/hongling-hero.jpg", kind: "image", sortOrder: 10 },
    { key: "about_image", label: "About Page Image", url: "/site-assets/company/assembly-line.jpg", kind: "image", sortOrder: 11 },
    { key: "warehouse_image", label: "Warehouse Image", url: "/site-assets/company/warehouse.jpg", kind: "image", sortOrder: 12 },
    { key: "factory_yard_image", label: "Factory Yard Image", url: "/site-assets/company/factory-yard.jpg", kind: "image", sortOrder: 13 },
    { key: "africa_factory_image", label: "East Africa Factory Image", url: "/site-assets/company/africa-factory.jpg", kind: "image", sortOrder: 14 },
    { key: "gallery_items", label: "Company Gallery Items", url: JSON.stringify(siteData.gallery), kind: "json", sortOrder: 30 },
    { key: "video_items", label: "Company Video Items", url: JSON.stringify(siteData.videos), kind: "json", sortOrder: 31 },
  ];

  for (const item of siteMedia) {
    await prisma.siteMedia.upsert({
      where: { key: item.key },
      update: item,
      create: item,
    });
  }

  await prisma.post.upsert({
    where: { slug: "walton-motorcycle-supply-chain" },
    update: {
      title: "Walton motorcycle supply chain and East Africa market experience",
      excerpt: "A practical profile of Walton's motorcycle, parts, sourcing, assembly, and overseas market background.",
      featuredImage: "/site-assets/company/warehouse.jpg",
    },
    create: {
      title: "Walton motorcycle supply chain and East Africa market experience",
      slug: "walton-motorcycle-supply-chain",
      excerpt: "A practical profile of Walton's motorcycle, parts, sourcing, assembly, and overseas market background.",
      content: [
        "<p>Fuzhou Walton Import & Export Co., Ltd. focuses on motorcycle parts processing and export, with a team background in motorcycle sales, maintenance, brand operation, factory sourcing, and overseas market service.</p>",
        "<p>Since 1993, the company leader has worked in motorcycle sales and repair services, represented brands including Honda, Yamaha, Suzuki and Haojue, and built more than 20 sales stores and 4S repair service stores.</p>",
        "<p>Walton's product direction covers CG125, GN125, TVS125, BAJAJ150 engines and parts, CKD motorcycle cooperation, market-fit accessories, East Africa assembly experience, warehouse supply, and after-sales support.</p>",
      ].join(""),
      featuredImage: "/site-assets/company/warehouse.jpg",
      authorName: "Walton Team",
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
