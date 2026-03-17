import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
} from "react-native";

const breeds = [
  {
    id: 1,
    name: "Hermelin",
    size: "Liten",
    weight: "ca. 0,8–1,3 kg",
    temperament: "Våken, livlig og ofte kvikk.",
    colors: ["Hvit rødøyd", "Hvit blåøyd", "Flere godkjente farger avhengig av linje"],
    reproduction:
      "Kjønnsmoden tidlig. Små kull er vanlig sammenlignet med større raser. Drektighet hos kanin er normalt rundt 30–33 dager.",
    pros: ["Tar lite plass", "Lett å håndtere fysisk", "Populær som kjæledyr og utstilling"],
    cons: [
      "Kan være mer nervøs enn tyngre raser",
      "Ikke ideell for små barn uten rolig håndtering",
      "Små kull sammenlignet med større raser",
    ],
    needs: ["Rolig miljø", "God sosialisering", "Romslig binge", "Mye høy og daglig aktivitet"],
    bestFor: "Passer for dem som vil ha en liten kanin med mye personlighet.",
  },
  {
    id: 2,
    name: "Dvergvedder",
    size: "Liten",
    weight: "ca. 1,4–1,9 kg",
    temperament: "Ofte roligere og sosial enn mange andre små raser.",
    colors: ["Viltgrå", "Svart", "Blå", "Hvit", "Madagaskar", "Kappe og flere varianter"],
    reproduction:
      "Tidlig kjønnsmodning. Vanligvis moderate kull. Drektighet normalt 30–33 dager.",
    pros: ["Svært populær familiekanin", "Ofte tillitsfull", "Fin størrelse for både inne og ute"],
    cons: ["Hengeører kan kreve ekstra øresjekk", "Kan lett bli overvektig", "Tett pels krever oppfølging i røyteperioder"],
    needs: ["Daglig tilsyn av ører og klør", "Kontroll på vekt", "God plass til hopping", "Selskap av kompatibel kanin"],
    bestFor: "God allround-rase for mange hjem.",
  },
  {
    id: 3,
    name: "Løvehodekanin",
    size: "Liten",
    weight: "ca. 1,2–1,7 kg",
    temperament: "Søt, kvikk og ofte nysgjerrig.",
    colors: ["Hvit", "Svart", "Blå", "Viltfarget", "Japaner og flere"],
    reproduction:
      "Som liten rase blir den tidlig kjønnsmoden. Kullstørrelse ofte mindre enn hos store raser.",
    pros: ["Veldig dekorativ", "Populær som selskapskanin", "Mange fine fargevarianter"],
    cons: ["Mer pelsstell rundt manke", "Kan få tover", "Noen linjer kan ha tann- eller bittutfordringer"],
    needs: ["Jevnlig pelsstell", "Ekstra kontroll rundt øyne og bakpart", "Fiberrikt kosthold for tannslitasje"],
    bestFor: "Passer for dem som vil ha en liten, flott rase og tåler litt mer stell.",
  },
  {
    id: 4,
    name: "Rex",
    size: "Mellomstor",
    weight: "ca. 3–4,5 kg",
    temperament: "Rolig, vennlig og ofte lett å få tam.",
    colors: ["Castor", "Svart", "Blå", "Hvit", "Havanna", "Otter"],
    reproduction:
      "Moderate kull. Størrelsen gjør ofte avl og oppfostring mer robust enn hos de minste rasene.",
    pros: ["Spesiell fløyelsmyk pels", "Ofte rolig gemytt", "Fin størrelse for håndtering"],
    cons: ["Pelsen tåler ikke hard håndtering like godt", "Kan få trykksår på dårlig underlag", "Ikke like værhard som grovere pels"],
    needs: ["Tørt og rent underlag", "God isolasjon ute vinterstid", "Rolig håndtering av pels"],
    bestFor: "Passer for dem som vil ha en middels stor, rolig rase.",
  },
  {
    id: 5,
    name: "New Zealand",
    size: "Stor",
    weight: "ca. 4–5,5 kg",
    temperament: "Rolig, robust og matglad.",
    colors: ["Hvit", "Rød", "Svart"],
    reproduction:
      "Kjent for god reproduksjon og jevne kull. Større kull er vanligere enn hos små raser.",
    pros: ["Robust rase", "God morsegenskap i mange linjer", "Passer godt for dem som vil ha større kanin"],
    cons: ["Krever mer plass", "Spiser mer", "Tyngre å håndtere for barn"],
    needs: ["Større binge", "Godt underlag for poter", "Mer fôr og høyforbruk"],
    bestFor: "God for dem som vil ha en stor, stødig kanin eller jobber med avl i litt større skala.",
  },
  {
    id: 6,
    name: "Fransk vedder",
    size: "Stor",
    weight: "ca. 5–7 kg",
    temperament: "Mild, tung og ofte rolig.",
    colors: ["Viltgrå", "Jerngrå", "Blå", "Svart", "Gul og flere"],
    reproduction:
      "Store hunner kan få gode kull, men rasen krever mer plass og mer oppfølging rundt hold og beinhelse.",
    pros: ["Svært rolig uttrykk", "Imponerende størrelse", "Ofte trivelig selskapskanin"],
    cons: ["Trenger mye plass", "Hengeører krever jevnlig kontroll", "Kan få belastning på ledd hvis den blir for tung"],
    needs: ["Romslig og tørt opphold", "Stabil temperatur", "Kontroll på vekt og negler", "Stor utegård"],
    bestFor: "Best for dem som har god plass og vil ha en stor, rolig rase.",
  },
  {
    id: 7,
    name: "Belgisk hare",
    size: "Mellomstor til stor",
    weight: "ca. 3–4 kg",
    temperament: "Svært aktiv, følsom og elegant.",
    colors: ["Rødbrun harefarget"],
    reproduction:
      "Kan avles fint, men rasen er ofte mer krevende i temperament og miljø enn tyngre, roligere raser.",
    pros: ["Svært vakker og atletisk", "Høy aktivitet og spenstig uttrykk", "Spennende rase for erfarne"],
    cons: ["Kan være stresset", "Mindre egnet for små barn", "Krever mye plass og ro rundt seg"],
    needs: ["Lang løpeflate", "Lite stress", "Skjulesteder", "Tålmodig håndtering"],
    bestFor: "Passer best for dem som vil ha en aktiv og elegant rase, og som har erfaring.",
  },
  {
    id: 8,
    name: "Flandernkjempe",
    size: "Svært stor",
    weight: "ca. 6–10+ kg",
    temperament: "Rolig kjempe, ofte mild og tregere i tempo.",
    colors: ["Stålfarget", "Sand", "Svart", "Blå", "Lys grå"],
    reproduction:
      "Større kropp gir ofte rom for større kull, men alt rundt paring, binger og oppvekst krever mer plass og kraftigere utstyr.",
    pros: ["Imponerende størrelse", "Ofte rolig gemytt", "Kan bli svært tam"],
    cons: ["Krever mye plass og mye fôr", "Tyngre belastning på poter og ledd", "Ikke praktisk i små anlegg"],
    needs: ["Svært romslig opphold", "Godt underlag", "Vektkontroll", "Ekstra robuste matskåler og hus"],
    bestFor: "For dem som har god plass og virkelig ønsker en stor rase.",
  },
];

const sizeFilters = ["Alle", "Liten", "Mellomstor", "Stor"];

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function BulletList({ items, color = "#334155" }) {
  return (
    <View style={{ gap: 6 }}>
      {items.map((item, index) => (
        <Text key={`${item}-${index}`} style={[styles.listText, { color }]}>
          • {item}
        </Text>
      ))}
    </View>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [sizeFilter, setSizeFilter] = useState("Alle");

  const filteredBreeds = useMemo(() => {
    return breeds.filter((breed) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q.length === 0 ||
        breed.name.toLowerCase().includes(q) ||
        breed.temperament.toLowerCase().includes(q) ||
        breed.colors.join(" ").toLowerCase().includes(q) ||
        breed.bestFor.toLowerCase().includes(q);

      const matchesSize =
        sizeFilter === "Alle" || breed.size.toLowerCase().includes(sizeFilter.toLowerCase());

      return matchesQuery && matchesSize;
    });
  }, [query, sizeFilter]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.eyebrow}>Kaninrase-oversikt</Text>
          <Text style={styles.title}>Trines kaninguide</Text>
          <Text style={styles.subtitle}>
            En enkel mobilapp med raser, farger, reproduksjon, fordeler, ulemper og krav til stell.
          </Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Søk etter rase, farge eller temperament"
            placeholderTextColor="#94a3b8"
            style={styles.searchInput}
          />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
            {sizeFilters.map((filter) => {
              const active = filter === sizeFilter;
              return (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setSizeFilter(filter)}
                  style={[styles.filterButton, active && styles.filterButtonActive]}
                >
                  <Text style={[styles.filterButtonText, active && styles.filterButtonTextActive]}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Generelt om reproduksjon og hold</Text>
          <BulletList
            items={[
              "Drektighet hos kanin er vanligvis rundt 30–33 dager.",
              "Små raser blir gjerne kjønnsmodne tidligere enn store raser.",
              "Kullstørrelse varierer med rase, linje, alder, helse og hold.",
              "Kaniner bør ha god plass, mye høy og daglig tilsyn.",
              "Bruk alltid veterinær og seriøse rasekilder før avl.",
            ]}
          />
        </View>

        {filteredBreeds.map((breed) => (
          <View key={breed.id} style={styles.breedCard}>
            <View style={styles.breedHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.breedName}>{breed.name}</Text>
                <Text style={styles.breedMeta}>{breed.weight}</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{breed.size}</Text>
              </View>
            </View>

            <Section title="Temperament">
              <Text style={styles.bodyText}>{breed.temperament}</Text>
            </Section>

            <Section title="Vanlige farger">
              <View style={styles.chipsWrap}>
                {breed.colors.map((color) => (
                  <View key={color} style={styles.chip}>
                    <Text style={styles.chipText}>{color}</Text>
                  </View>
                ))}
              </View>
            </Section>

            <Section title="Reproduksjon">
              <Text style={styles.bodyText}>{breed.reproduction}</Text>
            </Section>

            <View style={styles.twoCol}>
              <View style={styles.goodBox}>
                <Text style={styles.boxTitle}>Fordeler</Text>
                <BulletList items={breed.pros} color="#14532d" />
              </View>
              <View style={styles.badBox}>
                <Text style={styles.boxTitle}>Ulemper</Text>
                <BulletList items={breed.cons} color="#7f1d1d" />
              </View>
            </View>

            <Section title="Hva rasen krever">
              <BulletList items={breed.needs} />
            </Section>

            <Section title="Passer best for">
              <Text style={styles.bodyText}>{breed.bestFor}</Text>
            </Section>
          </View>
        ))}

        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>Tips</Text>
          <Text style={styles.footerText}>
            Denne appen er laget for rask oversikt. Skal dere drive aktiv avl, bør dere i tillegg bruke
            raseklubb, oppdretter og veterinær som kilder.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  container: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  eyebrow: {
    color: "#7c3aed",
    fontWeight: "700",
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    color: "#475569",
    marginTop: 8,
    lineHeight: 21,
  },
  searchInput: {
    marginTop: 16,
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#0f172a",
    fontSize: 16,
  },
  filterRow: {
    gap: 10,
    paddingTop: 14,
  },
  filterButton: {
    backgroundColor: "#eef2ff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  filterButtonActive: {
    backgroundColor: "#4f46e5",
  },
  filterButtonText: {
    color: "#312e81",
    fontWeight: "700",
  },
  filterButtonTextActive: {
    color: "#ffffff",
  },
  infoCard: {
    backgroundColor: "#fff7ed",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#fed7aa",
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#9a3412",
    marginBottom: 10,
  },
  breedCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    gap: 12,
  },
  breedHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  breedName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
  },
  breedMeta: {
    marginTop: 4,
    color: "#64748b",
  },
  badge: {
    backgroundColor: "#ede9fe",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  badgeText: {
    color: "#5b21b6",
    fontWeight: "700",
  },
  section: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  bodyText: {
    color: "#334155",
    lineHeight: 21,
  },
  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipText: {
    color: "#334155",
    fontWeight: "600",
  },
  twoCol: {
    gap: 12,
  },
  goodBox: {
    backgroundColor: "#ecfdf5",
    borderRadius: 18,
    padding: 14,
  },
  badBox: {
    backgroundColor: "#fef2f2",
    borderRadius: 18,
    padding: 14,
  },
  boxTitle: {
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 8,
    color: "#0f172a",
  },
  listText: {
    lineHeight: 20,
  },
  footerCard: {
    backgroundColor: "#eef2ff",
    borderRadius: 24,
    padding: 18,
  },
  footerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#312e81",
    marginBottom: 8,
  },
  footerText: {
    color: "#334155",
    lineHeight: 21,
  },
});
