import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Users, Target, Sparkles, TrendingUp, Award, Star, BarChart3, PieChart, LineChart } from "lucide-react";
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, Area, AreaChart } from 'recharts';
import Footer from "@/components/Footer";

const Index = () => {
  const [stats, setStats] = useState({ athletes: 0, groups: 0, topics: 0, coaches: 0 });
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true });

  // Animated counter effect
  useEffect(() => {
    if (isStatsInView) {
      const targetStats = { athletes: 234, groups: 12, topics: 48, coaches: 18 };
      const duration = 2000;
      const steps = 60;
      const increment = {
        athletes: targetStats.athletes / steps,
        groups: targetStats.groups / steps,
        topics: targetStats.topics / steps,
        coaches: targetStats.coaches / steps,
      };

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setStats({
          athletes: Math.floor(increment.athletes * currentStep),
          groups: Math.floor(increment.groups * currentStep),
          topics: Math.floor(increment.topics * currentStep),
          coaches: Math.floor(increment.coaches * currentStep),
        });

        if (currentStep >= steps) {
          setStats(targetStats);
          clearInterval(timer);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isStatsInView]);

  // Sample data for graphs
  const performanceData = [
    { month: 'Jan', performance: 65, athletes: 120 },
    { month: 'Feb', performance: 72, athletes: 135 },
    { month: 'Mar', performance: 78, athletes: 148 },
    { month: 'Apr', performance: 85, athletes: 162 },
    { month: 'May', performance: 82, athletes: 175 },
    { month: 'Jun', performance: 90, athletes: 189 },
  ];

  const sportDistribution = [
    { name: 'Basketball', value: 35, color: '#8b5cf6' },
    { name: 'Soccer', value: 28, color: '#06b6d4' },
    { name: 'Tennis', value: 20, color: '#10b981' },
    { name: 'Swimming', value: 17, color: '#f59e0b' },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Basketball Coach",
      content: "AthleteHub has revolutionized how I manage my team. The insights are incredible!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Swimming Instructor",
      content: "The analytics and tracking features help me optimize training programs perfectly.",
      rating: 5,
    },
    {
      name: "Emma Davis",
      role: "Tennis Pro",
      content: "Outstanding platform for athlete development. Highly recommend!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="text-center relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-3xl mb-6"
            whileHover={{ scale: 1.1, rotate: 10 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Trophy className="w-10 h-10 text-primary-foreground" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-6">
            AthleteHub
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Manage athletes, coaches, and training programs with ease
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link to="/signup">
            <Button
              size="lg"
              className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity h-14 px-8 text-lg font-semibold"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Get Started
            </Button>
          </Link>
          <Link to="/login">
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg font-semibold border-2 border-primary/20 hover:bg-primary/10"
            >
              Sign In
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {[
            { icon: Users, title: "Manage Athletes", desc: "Track and manage athlete progress" },
            { icon: Target, title: "Organize Groups", desc: "Create and manage training groups" },
            { icon: Trophy, title: "Coach Teams", desc: "Assign coaches and monitor performance" },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 hover:shadow-glow transition-all"
            >
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 mx-auto">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics Section */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-24 mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-muted-foreground text-lg">Real results from real athletes and coaches</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: stats.athletes, label: "Active Athletes", icon: Users },
              { value: stats.groups, label: "Training Groups", icon: Target },
              { value: stats.topics, label: "Topics Covered", icon: BookOpen },
              { value: stats.coaches, label: "Expert Coaches", icon: Trophy },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  {stat.value.toLocaleString()}+
                </div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Graph Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Performance Analytics
            </h2>
            <p className="text-muted-foreground text-lg">Track progress with advanced data visualization</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Performance Trend Chart */}
            <Card className="bg-card/80 backdrop-blur-xl border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold">Performance Trends</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="performance"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Sport Distribution Chart */}
            <Card className="bg-card/80 backdrop-blur-xl border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <PieChart className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold">Sport Distribution</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <RechartsPieChart.Pie
                      data={sportDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sportDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </RechartsPieChart.Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {sportDistribution.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              What Our Users Say
            </h2>
            <p className="text-muted-foreground text-lg">Trusted by athletes and coaches worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-card/80 backdrop-blur-xl border-border/50 h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-primary rounded-3xl p-8 md:p-12 text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Athletic Journey?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of athletes and coaches who trust AthleteHub for their training needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-14 px-8 text-lg font-semibold"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 h-14 px-8 text-lg font-semibold"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Index;
