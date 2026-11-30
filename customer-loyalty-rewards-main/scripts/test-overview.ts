import prisma from '../src/lib/prisma'

async function main() {
  try {
    console.log('Testing queries...')
    const totalCodes = await prisma.boxCode.count()
    console.log('totalCodes:', totalCodes)
    const redeemedCount = await prisma.boxCode.count({ where: { status: 'REDEEMED' } })
    console.log('redeemedCount:', redeemedCount)
    const unclaimedCount = await prisma.boxCode.count({ where: { status: 'UNCLAIMED' } })
    console.log('unclaimedCount:', unclaimedCount)
    const revokedCount = await prisma.boxCode.count({ where: { status: 'REVOKED' } })
    console.log('revokedCount:', revokedCount)
    const activeCustomers = await prisma.customer.count()
    console.log('activeCustomers:', activeCustomers)
    const totalPointsIssuedAgg = await prisma.customer.aggregate({ _sum: { totalEarned: true } })
    console.log('totalPointsIssuedAgg:', totalPointsIssuedAgg)
    const totalPointsSpentAgg = await prisma.rewardRedemption.aggregate({ _sum: { pointsSpent: true } })
    console.log('totalPointsSpentAgg:', totalPointsSpentAgg)
    const batches = await prisma.batch.findMany({
      orderBy: { createdAt: 'desc' },
      take: 30,
      include: {
        codes: {
          select: {
            id: true,
            code: true,
            status: true,
            redeemedAt: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'asc' },
        },
        _count: {
          select: { codes: true },
        },
      },
    })
    console.log('batches count:', batches.length)
    const recentRedemptions = await prisma.rewardRedemption.findMany({
      orderBy: { createdAt: 'desc' },
      take: 25,
      include: {
        customer: { select: { id: true, name: true, contact: true } },
        reward: { select: { id: true, title: true, pointsCost: true } },
      },
    })
    console.log('recentRedemptions count:', recentRedemptions.length)
    const recentFraudLogs = await prisma.fraudLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 40,
    })
    console.log('recentFraudLogs count:', recentFraudLogs.length)
    console.log('ALL QUERIES PASSED!')
  } catch (err) {
    console.error('ERROR OCCURRED:', err)
  } finally {
    await prisma.$disconnect()
  }
}

main()
