import { PrismaClient, ArtType, AudienceType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding museums...')

  const museums = await Promise.all([
    prisma.museum.upsert({
      where: { id: 'moca-shanghai' },
      update: {},
      create: {
        id: 'moca-shanghai',
        name: '上海当代艺术博物馆',
        city: '上海',
        country: 'CN',
        address: '上海市黄浦区花园港路200号',
        latitude: 31.2304,
        longitude: 121.4737,
        coverImage: 'https://images.unsplash.com/photo-1541367777708-7905fe3296c0?w=800&q=80',
        images: [],
        artTypes: [ArtType.CONTEMPORARY, ArtType.INSTALLATION],
        audience: [AudienceType.ENTHUSIAST, AudienceType.STUDENT],
        rating: 4.8,
        reviewCount: 1243,
        price: 6000,
        openHours: '11:00 - 19:00',
        isOpenToday: true,
        officialUrl: 'https://www.mocashanghai.org',
        isVerified: true,
      },
    }),
    prisma.museum.upsert({
      where: { id: 'long-museum' },
      update: {},
      create: {
        id: 'long-museum',
        name: '龙美术馆（西岸馆）',
        city: '上海',
        country: 'CN',
        address: '上海市徐汇区龙腾大道3398号',
        latitude: 31.1584,
        longitude: 121.4615,
        coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        images: [],
        artTypes: [ArtType.CONTEMPORARY, ArtType.CLASSICAL],
        audience: [AudienceType.ENTHUSIAST, AudienceType.COUPLE],
        rating: 4.9,
        reviewCount: 2891,
        price: 10000,
        openHours: '10:00 - 18:00',
        isOpenToday: true,
        isVerified: true,
      },
    }),
  ])

  console.log(`Seeded ${museums.length} museums.`)

  console.log('Seeding exhibitions...')

  await prisma.exhibition.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'ex-001',
        museumId: 'moca-shanghai',
        name: '无限生长：植物与艺术的对话',
        curator: '林晓华',
        artists: ['徐冰', '蔡国强'],
        coverImage: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&q=80',
        startDate: new Date('2026-02-15'),
        endDate: new Date('2026-05-10'),
        artTypes: [ArtType.INSTALLATION, ArtType.CONTEMPORARY],
        description: '探索植物生命力与当代艺术表达的深层对话',
      },
      {
        id: 'ex-002',
        museumId: 'moca-shanghai',
        name: '镜像城市：城市影像摄影展',
        curator: '王建明',
        artists: ['Andreas Gursky', '张晓'],
        coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80',
        startDate: new Date('2026-03-01'),
        endDate: new Date('2026-04-20'),
        artTypes: [ArtType.PHOTOGRAPHY, ArtType.CONTEMPORARY],
        description: '来自全球15座城市的影像记录与反思',
      },
    ],
  })

  console.log('Seed complete.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
