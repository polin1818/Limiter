import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const usedData = 1.2; // GB (mock)
  const limitData = 5; // GB (mock)
  const percent = Math.round((usedData / limitData) * 100);

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="speedometer-outline" size={28} color="#4F46E5" />
        <ThemedText type="title" style={styles.title}>
          Limiter
        </ThemedText>
      </View>

      {/* Data Card */}
      <View style={styles.card}>
        <Ionicons name="cellular-outline" size={40} color="#22C55E" />
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Consommation actuelle
        </ThemedText>

        <ThemedText style={styles.dataText}>
          {usedData} GB / {limitData} GB
        </ThemedText>

        <ThemedText style={styles.percentText}>
          {percent}% utilisé
        </ThemedText>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <ActionButton
          icon="settings-outline"
          label="Définir une limite"
          href="/limit"
        />
        <ActionButton
          icon="stats-chart-outline"
          label="Dashboard"
          href="/dashboard"
        />
        <ActionButton
          icon="leaf-outline"
          label="Mode économie"
        />
      </View>
    </ThemedView>
  );
}

/* ---------- Composant Bouton ---------- */
function ActionButton({
  icon,
  label,
  href,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  href?: string;
}) {
  if (href) {
    return (
      <Link href={href} asChild>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name={icon} size={24} color="#fff" />
          <ThemedText style={styles.actionText}>{label}</ThemedText>
        </TouchableOpacity>
      </Link>
    );
  }

  return (
    <TouchableOpacity style={styles.actionButton}>
      <Ionicons name={icon} size={24} color="#fff" />
      <ThemedText style={styles.actionText}>{label}</ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 26,
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    marginTop: 8,
  },
  dataText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  percentText: {
    color: '#9CA3AF',
  },
  actions: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
  },
});
