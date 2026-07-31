import { useParams } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

export default function Theory() {
  const { module } = useParams();

  const renderContent = () => {
    switch (module) {
      case 'clapeyron':
        return (
          <div className="max-w-3xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">Clapeyron's Theorem of Three Moments</h1>
            
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Clapeyron's Theorem, formulated by Émile Clapeyron in 1857, establishes a relationship between the bending moments at three consecutive supports of a continuous beam. It is a powerful classical method for analyzing statically indeterminate continuous beams.
              </p>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8">
                <h3 className="text-blue-900 font-semibold mb-4">The General Equation</h3>
                <div className="overflow-x-auto">
                  <BlockMath math="M_A L_1 + 2M_B(L_1 + L_2) + M_C L_2 = -6\left(\frac{A_1 \bar{x}_1}{L_1} + \frac{A_2 \bar{x}_2}{L_2}\right)" />
                </div>
                <div className="mt-4 text-sm text-blue-800 space-y-2">
                  <p><InlineMath math="M_A, M_B, M_C" /> = Bending moments at supports A, B, and C.</p>
                  <p><InlineMath math="L_1, L_2" /> = Lengths of the first and second spans.</p>
                  <p><InlineMath math="A_1, A_2" /> = Areas of the free bending moment diagrams.</p>
                  <p><InlineMath math="\bar{x}_1, \bar{x}_2" /> = Centroidal distances from the outer supports.</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">Assumptions</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>The beam is of constant cross-section (constant EI) throughout the span.</li>
                <li>The material is homogeneous, isotropic, and obeys Hooke's Law.</li>
                <li>The supports are rigid and do not settle (or settlement is accounted for separately).</li>
              </ul>

              <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">Derivation Outline</h3>
              <p className="text-slate-700 mb-4">
                The theorem is derived from the principle of consistent deformation. The slope of the elastic curve just to the left of the middle support must equal the slope just to the right of the middle support, ensuring continuity.
              </p>
              
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
                <p className="text-sm font-semibold text-slate-500 mb-2">Step 1: Slope from Span 1</p>
                <BlockMath math="\theta_{B1} = \frac{A_1 \bar{x}_1}{E I L_1} + \frac{M_A L_1}{6 E I} + \frac{M_B L_1}{3 E I}" />
                
                <p className="text-sm font-semibold text-slate-500 mt-6 mb-2">Step 2: Slope from Span 2</p>
                <BlockMath math="\theta_{B2} = -\left( \frac{A_2 \bar{x}_2}{E I L_2} + \frac{M_C L_2}{6 E I} + \frac{M_B L_2}{3 E I} \right)" />
                
                <p className="text-sm font-semibold text-slate-500 mt-6 mb-2">Step 3: Equate and Simplify</p>
                <p className="text-sm text-slate-600 mb-2">Since <InlineMath math="\theta_{B1} = \theta_{B2}" />, equating the two gives the standard Three Moment Equation.</p>
              </div>
            </div>
          </div>
        );
      case 'slope-deflection':
        return (
          <div className="max-w-3xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">Slope Deflection Method</h1>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                The Slope Deflection Method relates the internal moments at the ends of a member to the rotations and displacements of its ends. It forms the basis of the modern matrix stiffness method.
              </p>
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 mb-8">
                <h3 className="text-emerald-900 font-semibold mb-4">Fundamental Equation</h3>
                <BlockMath math="M_{AB} = \frac{2EI}{L} \left( 2\theta_A + \theta_B - \frac{3\Delta}{L} \right) + FEM_{AB}" />
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="max-w-3xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight capitalize">{module?.replace('-', ' ')}</h1>
            <p className="text-slate-600 text-lg">Theory content for this module is currently being authored.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full bg-white overflow-y-auto">
      {renderContent()}
    </div>
  );
}
