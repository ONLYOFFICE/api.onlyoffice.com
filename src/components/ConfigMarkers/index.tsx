import TagBadge from '@site/src/components/TagBadge';
import styles from './styles.module.css';

// Markers after a parameter name on the server-config page, which ONLYOFFICE/server
// generates as `| adminPanel.host<ConfigMarkers commercial /> | ...`.
// Keep it directly after the name, with no space: APITable takes the row anchor from
// the first text node of the cell, so a trailing space would end up in the id.
export type ConfigMarkersProps = {
  // The setting can be overridden per tenant.
  tenant?: boolean;
  // The setting works only in the commercial editions.
  commercial?: boolean;
};

const MARKERS = [
  {prop: 'tenant', label: 'T', title: 'Per-tenant override supported'},
  {prop: 'commercial', label: 'COM', title: 'Commercial edition required'}
] as const;

export default function ConfigMarkers(props: ConfigMarkersProps) {
  const markers = MARKERS.filter(m => props[m.prop]);
  if (markers.length === 0) return null;
  return (
    <span className={styles.markers}>
      {markers.map(m => (
        <TagBadge key={m.prop} label={m.label} title={m.title} role="img" aria-label={m.title} />
      ))}
    </span>
  );
}
