import { motion } from "framer-motion";
import {
  ExternalLink,
  FolderOpen,
  BarChart3,
  Package,
  Truck,
  Cog,
  PieChart,
  Calendar,
  TrendingUp,
  Palette,
  FileText,
  ActivitySquare,
  Sparkles,
} from "lucide-react";

interface PortfolioItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}

const portfolioData = {
  operations: {
    title: "Operations & Supply Chain Analytics",
    description:
      "A deep dive into data-driven solutions for real-world operations — forecasting, logistics, inventory, and project management.",
    mainLink:
      "https://drive.google.com/drive/folders/1jB9AaSCOjYU6lTn5r_fcVPpIHL2orviU",
    items: [
      {
        title: "Forecasting",
        description:
          "Forecasting models are used to predict future demand or trends based on past data. The models here include Moving Average, Exponential Smoothing, Weighted Average, Linear Forecasting, and a Monte Carlo simulation — helping businesses plan inventory, production, and resources efficiently.",
        icon: <BarChart3 className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/1WdDbek9CTHpsZTvRWAxDgWXLrNPAN__4",
      },
      {
        title: "Inventory Management",
        description:
          "This section demonstrates how to manage stock effectively using ABC-XYZ Analysis (categorizing items by importance and demand variability) and models like EOQ (Economic Order Quantity) and the Newsvendor Model for cost-optimized ordering strategies.",
        icon: <Package className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/19KYHnfX3euCdUrQqA8iJm2NKqpDmNQhL",
      },
      {
        title: "Logistics",
        description:
          "Focused on global logistics and distribution optimization. The EXIM Calculator automates import-export costing, while the Route Planning model optimizes warehouse routes and truck loads to minimize transit time and maximize capacity utilization.",
        icon: <Truck className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/17AynS8a1AGc0XPf9gLdCNGqioqs5YxtW",
      },
      {
        title: "Operations",
        description:
          "Contains models for Productivity and Efficiency Analysis, which measure how effectively input resources are transformed into output. This helps evaluate employee performance, equipment utilization, and process throughput. Also, the Business Process Management methods such as BPMN & Value Stream Mapping for Process Mapping.",
        icon: <Cog className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/1Gd9C_fpQUgv3ZmRbcUEfwiPJV86mSwW5",
      },
      {
        title: "Power BI Dashboard",
        description:
          "This section features interactive dashboards built in Microsoft Power BI — integrating visual analytics with real-time data to reveal key operational trends. Dashboards include Inventory & Supply Chain, Purchase Order & Spend Analysis, and a unified Supply Chain Dashboard with a custom-designed layout.",
        icon: <PieChart className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/174Vnr6PjY5pSV3zGLYJUD3wu6VVYRFvB",
      },
      {
        title: "Project Management",
        description:
          "Covers Critical Path Method (CPM), PERT, Triangular Distribution, and Project Crashing — key techniques in scheduling, uncertainty estimation, and resource optimization to ensure timely project completion.",
        icon: <Calendar className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/1hreJqYt_vGsENaMpGc10sdbdJmLXtV3i",
      },
      {
        title: "Sales & Operations Planning (S&OP)",
        description:
          "Integrates demand forecasting with operational capacity to create balanced, data-supported business plans. This includes datasets, forecasting models, and case studies illustrating how S&OP improves coordination between sales, production, and inventory teams.",
        icon: <TrendingUp className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/1eMbCB0PKrqle7j8OAdxBgRCBCH_muH5O",
      },
    ],
  },
  creative: {
    title: "Graphic Designing & Editing",
    description:
      "A creative extension of analytical storytelling using Adobe Photoshop, Illustrator, and After Effects.",
    mainLink:
      "https://drive.google.com/drive/folders/1QlD21DbfpWH_KqxfnMSsvLcBHMSPJTOi",
    items: [
      {
        title: "DTP + Graphics (PDF)",
        description:
          "Features posters, logos, infographics, and banners designed for academic and professional campaigns.",
        icon: <Palette className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/1QlD21DbfpWH_KqxfnMSsvLcBHMSPJTOi",
      },
      {
        title: "3D & Video Editing Folder",
        description:
          "Includes motion-tracked animations, typography effects, and 3D composition work built in After Effects.",
        icon: <FileText className="w-8 h-8" />,
        link: "https://drive.google.com/drive/folders/1_6OYJypDkqUu-yJ0HyoX6y1iF3C1f2Ys",
      },
    ],
  },
};

// Card for each portfolio item
const PortfolioCard = ({ item, index }: { item: any; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-[#2b6777] dark:hover:border-[#f5db31] transition-all duration-300"
  >
    <div className="flex items-start gap-4">
      <motion.div
        className="p-3 bg-[#c8d8e4] dark:bg-gray-700 rounded-lg text-[#2b6777] dark:text-[#f5db31] flex items-center justify-center"
        animate={{ y: [0, -4, 0], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        {item.icon}
      </motion.div>
      <div className="flex-1">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          {item.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
          {item.description}
        </p>
        <motion.a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#2b6777] dark:text-[#f5db31] font-semibold hover:gap-3 transition-all"
          whileHover={{ scale: 1.05 }}
        >
          View Files
          <ExternalLink size={16} />
        </motion.a>
      </div>
    </div>
  </motion.div>
);

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Portfolio
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2b6777] to-[#f5db31] mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-16">
          {/* --- Operations Section --- */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#c8d8e4] to-[#f2f2f2] dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-xl"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-6 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="p-4 bg-[#2b6777]/10 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(43,103,119,0.4)]"
                >
                  <ActivitySquare className="w-10 h-10 text-[#2b6777]" />
                </motion.div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {portfolioData.operations.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto md:mx-0">
                    {portfolioData.operations.description}
                  </p>
                </div>
              </div>

              <motion.a
                href={portfolioData.operations.mainLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#2b6777] text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-[#234d5a] transition-colors mx-auto md:mx-0"
                whileHover={{ scale: 1.05 }}
              >
                <FolderOpen size={20} />
                Open Folder
              </motion.a>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {portfolioData.operations.items.map((item, index) => (
                <PortfolioCard key={index} item={item} index={index} />
              ))}
            </div>
          </motion.div>

          {/* --- Creative Section --- */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#fff9c4] to-[#f2f2f2] dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-xl"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-6 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="p-4 bg-[#f5db31]/20 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(245,219,49,0.5)]"
                >
                  <Sparkles className="w-10 h-10 text-[#f5db31]" />
                </motion.div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {portfolioData.creative.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto md:mx-0">
                    {portfolioData.creative.description}
                  </p>
                </div>
              </div>

              <motion.a
                href={portfolioData.creative.mainLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#f5db31] text-black rounded-lg font-semibold flex items-center gap-2 hover:bg-[#e4c821] transition-colors mx-auto md:mx-0"
                whileHover={{ scale: 1.05 }}
              >
                <FolderOpen size={20} />
                Open Folder
              </motion.a>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {portfolioData.creative.items.map((item, index) => (
                <PortfolioCard key={index} item={item} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
