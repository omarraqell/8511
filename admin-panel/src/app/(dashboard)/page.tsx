import { prisma } from "@/lib/db";
import DashboardClient from "./DashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  // Query all counts in parallel for performance
  const [
    totalProducts,
    totalBrands,
    totalInquiries,
    totalBookings,
    totalConsignments,
    totalOrders,
    revenueAggregate,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.brand.count(),
    prisma.productInquiry.count(),
    prisma.serviceBooking.count(),
    prisma.consignmentSubmission.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: {
        total: true,
      },
    }),
  ]);

  // Query recent inquiries
  const rawRecentInquiries = await prisma.productInquiry.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc",
    },
  });

  // Query recent consignments
  const rawRecentConsignments = await prisma.consignmentSubmission.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc",
    },
  });

  // Query low stock items (stock <= 5)
  const rawLowStock = await prisma.productVariant.findMany({
    where: {
      stock: {
        lte: 5,
      },
    },
    include: {
      product: {
        include: {
          brand: true,
        },
      },
    },
    take: 5,
    orderBy: {
      stock: "asc",
    },
  });

  // Serialize models before passing to Client Component
  const metrics = {
    totalProducts,
    totalBrands,
    totalInquiries,
    totalBookings,
    totalConsignments,
    totalOrders,
    totalRevenue: revenueAggregate._sum.total ? Number(revenueAggregate._sum.total) : 0,
  };

  const recentInquiries = rawRecentInquiries.map(inq => ({
    id: inq.id,
    itemName: inq.itemName,
    contactName: inq.contactName,
    budget: inq.budget ? Number(inq.budget) : null,
    status: inq.status,
    createdAt: inq.createdAt.toISOString(),
  }));

  const recentConsignments = rawRecentConsignments.map(con => ({
    id: con.id,
    productName: con.productName,
    brand: con.brand,
    askingPrice: con.askingPrice ? Number(con.askingPrice) : null,
    status: con.status,
  }));

  const lowStockVariants = rawLowStock.map(v => ({
    id: v.id,
    sizeEu: v.sizeEu,
    stock: v.stock,
    productName: v.product.name,
    brandName: v.product.brand.name,
  }));

  return (
    <DashboardClient
      metrics={metrics}
      recentInquiries={recentInquiries}
      recentConsignments={recentConsignments}
      lowStockVariants={lowStockVariants}
    />
  );
}
