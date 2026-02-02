import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width - 40;

export default function Reports() {
  const earnings = {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets: [{ data: [450, 320, 580, 410, 620, 890, 210] }]
  };

  const sessions = {
    labels: ['W1','W2','W3','W4'],
    datasets: [{ data: [24, 32, 28, 35] }]
  };

  const pieData = [
    {
      name: 'Monthly',
      population: 65,
      color: '#00F5D4',
      legendFontColor: '#aaa',
      legendFontSize: 10,
    },
    {
      name: 'Weekly',
      population: 35,
      color: '#00D2FF',
      legendFontColor: '#aaa',
      legendFontSize: 10,
    },
  ];

  const chartConfig = {
    backgroundGradientFrom: '#151922',
    backgroundGradientTo: '#151922',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0,245,212, ${opacity})`,
    labelColor: () => '#888',
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: '#00F5D4'
    },
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Reports</Text>
        <Ionicons name="notifications-outline" size={24} color="white" />
      </View>

      {/* Earnings Line Chart */}
      <View style={styles.card}>
        <Text style={styles.section}>WEEKLY EARNINGS</Text>
        <LineChart
          data={earnings}
          width={screenWidth - 32}
          height={200}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          withInnerLines={false}
          withOuterLines={true}
          withVerticalLines={false}
          withHorizontalLines={true}
          withVerticalLabels={true}
          withHorizontalLabels={true}
          fromZero
        />
      </View>

      {/* Sessions Bar Chart */}
      <View style={styles.card}>
        <Text style={styles.section}>SESSION COMPLETION</Text>
        <BarChart
          data={sessions}
          width={screenWidth - 32}
          height={200}
          chartConfig={chartConfig}
          style={styles.chart}
          withInnerLines={false}
          fromZero
          showBarTops={false}
          yAxisLabel=""
          yAxisSuffix=""
        />
      </View>

      {/* Bottom grid */}
      <View style={styles.row}>
        {/* Pie */}
        <View style={[styles.card, styles.halfCard]}>
          <Text style={styles.section}>PLAN SPLIT</Text>
          <PieChart
            data={pieData}
            width={screenWidth / 2 - 26}
            height={140}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="0"
            absolute
          />
        </View>

        {/* Retention */}
        <View style={[styles.card, styles.halfCard]}>
          <Text style={styles.section}>RETENTION</Text>
          <Text style={styles.big}>94%</Text>
          <Text style={styles.sub}>Client satisfaction</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.section}>GOALS MET</Text>
          <Text style={styles.big}>12 / 15</Text>
        </View>
        <Ionicons name="trophy" size={32} color="#00F5D4" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0D14',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  card: {
    marginTop: 20,
    backgroundColor: '#151922',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  halfCard: {
    flex: 1,
  },
  section: {
    color: '#6B7280',
    fontSize: 11,
    marginBottom: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  big: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
  },
  sub: {
    color: '#6B7280',
    fontSize: 12,
    marginTop: 4,
  },
  footer: {
    marginTop: 20,
    marginBottom: 30,
    backgroundColor: '#151922',
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 8,
  },
});